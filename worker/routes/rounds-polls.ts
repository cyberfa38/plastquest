type RoundsPollStatement = {
  bind(...values: unknown[]): RoundsPollStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type RoundsPollEnv = {
  DB?: {
    prepare(query: string): RoundsPollStatement;
    batch(statements: RoundsPollStatement[]): Promise<unknown>;
  };
};

type RoundsPollSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string; [key: string]: unknown } };

type RoundsPollDependencies = {
  requireSession(request: Request, env: RoundsPollEnv, origin: string): Promise<RoundsPollSessionResult>;
  ensureSocialProfile(env: RoundsPollEnv, user: { id: string; [key: string]: unknown }): Promise<{ account_status?: string | null } | null>;
  isRoundsRecord(value: unknown): value is Record<string, unknown>;
  json(data: unknown, status?: number): Response;
};

/** Handles poll reads and votes for Rounds without changing the existing SQL or response contracts. */
export async function handleRoundsPollsRoute(
  request: Request,
  env: RoundsPollEnv,
  url: URL,
  dependencies: RoundsPollDependencies,
): Promise<Response | null> {
  const pollVoteMatch = url.pathname.match(/^\\/api\\/rounds\\/polls\\/([^/]+)\\/vote$/);
  if (pollVoteMatch && request.method === "POST") {
    const sessionResult = await dependencies.requireSession(request, env, url.origin);
    if (sessionResult.ok === false) return sessionResult.response;
    let body: unknown;
    try { body = await request.json(); } catch { return dependencies.json({ error: "invalid_json" }, 400); }
    if (!dependencies.isRoundsRecord(body)) return dependencies.json({ error: "invalid_json" }, 400);
    const optionIds = Array.isArray(body.optionIds)
      ? body.optionIds.filter((value: unknown): value is string => typeof value === "string")
      : [];
    if (optionIds.length < 1 || optionIds.length > 6 || new Set(optionIds).size !== optionIds.length) {
      return dependencies.json({ error: "invalid_poll_vote" }, 400);
    }
    const poll = await env.DB!.prepare("SELECT pp.id,pp.allows_multiple AS allowsMultiple,pp.closes_at AS closesAt,p.author_id AS authorId,p.moderation_status AS moderationStatus,p.deleted_at AS deletedAt,sp.account_status AS authorStatus,(pp.closes_at IS NOT NULL AND datetime(pp.closes_at)<=datetime('now')) AS isClosed FROM post_polls pp JOIN social_posts p ON p.id=pp.post_id JOIN social_profiles sp ON sp.user_id=p.author_id WHERE pp.id=? AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=p.author_id) OR (b.blocker_id=p.author_id AND b.blocked_id=?))").bind(pollVoteMatch[1], sessionResult.user.id, sessionResult.user.id).first<any>();
    if (!poll || poll.moderationStatus !== "visible" || poll.deletedAt || poll.authorStatus !== "active") {
      return dependencies.json({ error: "poll_not_found" }, 404);
    }
    if (poll.isClosed) return dependencies.json({ error: "poll_closed" }, 409);
    if (!poll.allowsMultiple && optionIds.length !== 1) return dependencies.json({ error: "single_choice_poll" }, 400);
    const profile = await dependencies.ensureSocialProfile(env, sessionResult.user);
    if (profile?.account_status !== "active") return dependencies.json({ error: "voting_restricted" }, 403);
    const options = await env.DB!.prepare("SELECT id FROM post_poll_options WHERE poll_id=?").bind(pollVoteMatch[1]).all<{ id: string }>();
    const validIds = new Set((options.results || []).map(option => option.id));
    if (optionIds.some(id => !validIds.has(id))) return dependencies.json({ error: "invalid_poll_option" }, 400);
    const statements = [env.DB!.prepare("DELETE FROM post_poll_votes WHERE poll_id=? AND user_id=?").bind(pollVoteMatch[1], sessionResult.user.id)];
    optionIds.forEach(optionId => statements.push(env.DB!.prepare("INSERT INTO post_poll_votes(poll_id,option_id,user_id) VALUES(?,?,?)").bind(pollVoteMatch[1], optionId, sessionResult.user.id)));
    await env.DB!.batch(statements);
    return dependencies.json({ voted: true });
  }

  const pollMatch = url.pathname.match(/^\\/api\\/rounds\\/polls\\/([^/]+)$/);
  if (pollMatch && request.method === "GET") {
    const sessionResult = await dependencies.requireSession(request, env, url.origin);
    if (sessionResult.ok === false) return sessionResult.response;
    const viewerId = sessionResult.user.id;
    const poll = await env.DB!.prepare("SELECT pp.id,pp.post_id AS postId,pp.question,pp.allows_multiple AS allowsMultiple,pp.closes_at AS closesAt,p.author_id AS authorId,(pp.closes_at IS NOT NULL AND datetime(pp.closes_at)<=datetime('now')) AS isClosed,(SELECT COUNT(DISTINCT v.user_id) FROM post_poll_votes v WHERE v.poll_id=pp.id) AS totalVotes FROM post_polls pp JOIN social_posts p ON p.id=pp.post_id WHERE pp.id=? AND p.moderation_status='visible' AND p.deleted_at IS NULL AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=p.author_id) OR (b.blocker_id=p.author_id AND b.blocked_id=?))").bind(pollMatch[1], viewerId, viewerId).first<any>();
    if (!poll) return dependencies.json({ error: "poll_not_found" }, 404);
    const options = await env.DB!.prepare("SELECT o.id,o.option_text AS optionText,o.position,(SELECT COUNT(*) FROM post_poll_votes v WHERE v.poll_id=o.poll_id AND v.option_id=o.id) AS voteCount,EXISTS(SELECT 1 FROM post_poll_votes mine WHERE mine.poll_id=o.poll_id AND mine.option_id=o.id AND mine.user_id=?) AS selected FROM post_poll_options o WHERE o.poll_id=? ORDER BY o.position").bind(viewerId, pollMatch[1]).all<any>();
    const myVotes = (options.results || []).filter((option: any) => option.selected).map((option: any) => option.id);
    return dependencies.json({ poll: { ...poll, options: options.results || [], myVotes } });
  }
  return null;
}
