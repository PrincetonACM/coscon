# COSCON Score Prediction data

Sign in with your team ID and password on the [Prediction data page](https://coscon-teams-yox36uhdaq-uc.a.run.app/prediction). The snapshot and feed require a team session. Use the same session cookie for the API requests below.

## Endpoints

- `GET /prediction/snapshot` downloads all current data from the latest publication. Start here and save its `cursor`.
- `GET /prediction/feed?after=CURSOR` returns the next published update after that cursor. HTTP 204 means you are caught up. Poll to receive later updates.
- Both endpoints share a limit of one request per second per team. Wait for the `Retry-After` interval on HTTP 429.

These paths are relative to [the participant portal](https://coscon-teams-yox36uhdaq-uc.a.run.app/). A script can create a session by requesting `GET /login`, reading the hidden `csrf` field, and posting it with `team_id` and `password` to `/login`. Keep the cookies from both requests in the same HTTP session.

## Fields

- `as_of` is the publication time in UTC. `cursor` is the version number.
- `teams[team_id]` contains `total` and `scores` keyed by problem or subproblem. A missing score counts as zero. Totals use the highest graded attempt for each subproblem and exclude the score prediction problem.
- `submissions[id]` contains `team_id`, `problem`, `submitted_at` in UTC, and `score`. A null score means grading is pending. The same submission ID can receive a grade or a correction later.
- An update has `upsert` and `remove` for both `teams` and `submissions`. Replace or add records in `upsert`, remove IDs in `remove`, then advance to the returned cursor. `columns` is the current list of problem labels.
- Publications batch changes on the scheduled scoreboard refresh. A submission received before the deadline can receive its score after the contest.
