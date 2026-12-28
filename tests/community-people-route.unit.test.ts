import { describe, expect, it, vi } from "vitest";
import { handleCommunityPeopleRoute } from "../worker/routes/community-people";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "viewer-1" };
const path = (value: string) => new URL("https://app.test" + value);
const request = (value: string, method = "GET") => new Request(path(value), { method });

function dependencies() {
  const readAvatarConfig = vi.fn((raw: string | null | undefined) => raw ? JSON.parse(raw) : null);
  return { json, readAvatarConfig };
}

describe("community people route", () => {
  it("ignores unrelated paths and unsupported methods without D1 access", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const deps = dependencies();
    expect(await handleCommunityPeopleRoute(request("/api/community/other"), env, path("/api/community/other"), user, deps)).toBeNull();
    expect(await handleCommunityPeopleRoute(request("/api/community/people", "POST"), env, path("/api/community/people"), user, deps)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns an empty list for a one-character query without D1 access", async () => {
    const prepare = vi.fn();
    const url = path("/api/community/people?q=%20A%20");
    const response = await handleCommunityPeopleRoute(request(url.pathname + url.search), { DB: { prepare } }, url, user, dependencies());
    expect(await response?.json()).toEqual({ people: [] });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves the original SQL, binding order, filters, avatar mapping, and single D1 read", async () => {
    const rows = [{
      user_id: "viewer-1",
      display_name: "Alex",
      avatar_json: '{"hair":"short"}',
      country_name: "Türkiye",
      university_name: "Example University",
      institution_name: "Example Hospital",
      friend_status: "accepted",
    }, {
      user_id: "member-2",
      display_name: "Sam",
      avatar_json: null,
      country_name: null,
      university_name: null,
      institution_name: null,
      friend_status: "none",
    }];
    const all = vi.fn().mockResolvedValue({ results: rows });
    const bind = vi.fn(() => ({ all }));
    const prepare = vi.fn(() => ({ bind }));
    const deps = dependencies();
    const url = path("/api/community/people?q=%20Al%_%5Cex%20&country=TR&university=Example&institution=Hospital");
    const response = await handleCommunityPeopleRoute(request(url.pathname + url.search), { DB: { prepare } }, url, user, deps);

    expect(prepare).toHaveBeenCalledTimes(1);
    expect(prepare).toHaveBeenCalledWith("SELECT p.user_id,p.display_name,p.avatar_json,CASE WHEN p.show_country=1 THEN p.country_name ELSE NULL END AS country_name,CASE WHEN p.show_university=1 THEN p.university_name ELSE NULL END AS university_name,CASE WHEN p.show_institution=1 THEN p.current_institution_name ELSE NULL END AS institution_name,CASE WHEN EXISTS(SELECT 1 FROM member_friends f WHERE f.status='accepted' AND ((f.user_id=? AND f.friend_user_id=p.user_id) OR (f.user_id=p.user_id AND f.friend_user_id=?))) THEN 'accepted' WHEN EXISTS(SELECT 1 FROM member_friends f WHERE f.status='pending' AND ((f.user_id=? AND f.friend_user_id=p.user_id) OR (f.user_id=p.user_id AND f.friend_user_id=?))) THEN 'pending' ELSE 'none' END AS friend_status FROM member_profiles p WHERE p.professional_profile_public=1 AND (?='' OR p.display_name LIKE ?) AND (?='' OR (p.show_country=1 AND p.country_name LIKE ?)) AND (?='' OR (p.show_university=1 AND p.university_name LIKE ?)) AND (?='' OR (p.show_institution=1 AND p.current_institution_name LIKE ?)) AND NOT EXISTS(SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=p.user_id) OR (b.friend_user_id=? AND b.user_id=p.user_id))) ORDER BY CASE WHEN p.user_id=? THEN 0 ELSE 1 END,p.display_name LIMIT 30");
    expect(bind).toHaveBeenCalledWith(
      "viewer-1", "viewer-1", "viewer-1", "viewer-1",
      "Al   ex", "%Al   ex%", "TR", "%TR%", "Example", "%Example%", "Hospital", "%Hospital%",
      "viewer-1", "viewer-1", "viewer-1",
    );
    expect(all).toHaveBeenCalledTimes(1);
    expect(deps.readAvatarConfig).toHaveBeenNthCalledWith(1, '{"hair":"short"}');
    expect(deps.readAvatarConfig).toHaveBeenNthCalledWith(2, null);
    expect(await response?.json()).toEqual({
      people: [
        { userId: "viewer-1", displayName: "Alex", avatar: { hair: "short" }, country: "Türkiye", university: "Example University", institution: "Example Hospital", friendStatus: "accepted", isYou: true },
        { userId: "member-2", displayName: "Sam", avatar: null, country: null, university: null, institution: null, friendStatus: "none", isYou: false },
      ],
    });
  });

  it("keeps empty search results in the same response shape", async () => {
    const all = vi.fn().mockResolvedValue({ results: [] });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ all })) }));
    const url = path("/api/community/people?q=al");
    const response = await handleCommunityPeopleRoute(request(url.pathname + url.search), { DB: { prepare } }, url, user, dependencies());
    expect(await response?.json()).toEqual({ people: [] });
    expect(prepare).toHaveBeenCalledTimes(1);
  });
});
