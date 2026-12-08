-- Public rankings expose a member's display name and learning XP. Require an affirmative choice.
UPDATE member_profiles SET ranking_public = 0 WHERE ranking_public <> 0;
