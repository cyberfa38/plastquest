-- Member-to-member rankings are visible by default; users can opt out at any time.
UPDATE member_profiles SET ranking_public = 1 WHERE ranking_public = 0;
