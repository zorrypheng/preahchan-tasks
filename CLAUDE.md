# Preahchan Tasks: notes for working on this repository

Internal task, weekly KPI, hours, files, notes and weekly-report app for the Preahchan team.
Runs on PocketBase 0.26.6 (`argonptg/pocketbase:0.26.6`) on the owner's ZimaOS NAS, public at https://d.preahchan.com.

## Layout
- `src/prototype.html`: the approved screens (UI, styles, Khmer and English text). Edit screens here.
- `src/live.js`: the PocketBase data layer added on top of the screens (loading, saving, realtime, login, uploads, PDF).
- `src/workflow.js`, `rich.js`, `costs.js`, `pwa.js`, `taskedit.js`, `stages.js`, `board.js`, `profile.js`, `clients.js`, `audit.js`, `projects.js`, `customflow.js`, `calendar.js`, `workreport.js`, `shoots.js`, `reports.js`, `docshare.js`, `gear.js`, `storyboard.js`, `automate.js`, `shootpage.js`, `navmenu.js`, `polish.js`, `search.js`, `handbook.js`, `creative.js`, `proposals.js`, `revisions.js`, `approvals.js`, `hold.js`, `postlink.js`, `monthly.js`, `leave.js`, `copy.js`, `guard.js`, `sync.js` (+ `workflow.css`): later features, inserted by the build in that order. `stages.js` holds the stage plan, Finish, work logs, timesheet and the Assistant manager role.
- Hours and KPI come from `work_logs` (one row per finished stage), not from `tasks.spent`. Finishing goes through `POST /api/pc/finish` (`pc.finishStage`).
- `tools/build.py`: builds `pb_public/index.html` from the two files above. Always run `python3 tools/build.py` after editing `src/` and commit the built file.
- Shot list and storyboard: `src/storyboard.js`, collections `shots` and `shot_templates`, task fields `sb_*`. Approval only through `POST /api/pc/sb`.
- Automations: rules in the `automations` collection, run by `pb_hooks/lib/auto.js` from the task hooks (stage finished, created, done); `tasks.auto_src` stops loops and repeats. Backup page: Excel export in `src/automate.js`; PocketBase's weekly full backup is set by migration 1766700000.
- Shooting page (`src/shootpage.js`): every scheduled shoot (mine or everyone's) with shot progress, equipment and storyboard status.
- Menu (`src/navmenu.js`): NAV[role] still decides access; this file only arranges it into fixed items + drop-down groups, adds the phone bottom bar and the "My day" home page for non-admins.
- Handbook (`src/handbook.js`): chapters in `handbook` (admin and manager edit), each person's "I have read and agree" in `handbook_ack`; version = newest `major_at`; `POST /api/pc/handbook/notify` tells everyone to re-read. Starter chapters come from migration 1766900000 with [brackets] (public repo: no names or private links in code). A second book, Creative standards (`handbook.book` / `handbook_ack.book` = "creative", migration 1767900000), is a draft only editors see until "Publish to staff" sets `major_at`; each book has its own version and confirmations.
- Creative hub (`src/creative.js`): Inspiration board + Learn (tutorials) in `refs`, watched in `ref_done`, task moodboard in `task_refs`. Only admin/manager set `ok` (approve tutorials), `pick`, `req_pos` (enforced in main.pb.js). `POST /api/pc/refthumb` fetches a preview only from an allowlist of public sites.
- Proposals (`src/proposals.js`, admin/manager only): library blocks in `prop_lib`, proposals in `proposals` (each keeps its own copy of the blocks in `data`, so library edits never change a sent proposal). The client page is `src/proppage.html`, built to `pb_public/p.html` and opened at `/p.html#TOKEN` without login; server side in `pb_hooks/lib/prop.js` + the Proposals section of main.pb.js (views, accept with signature, questions, 09:00 expiry and follow-ups, `prop` notifications). Starter blocks come from migration 1767200000 without prices.
- Revision rounds (`src/revisions.js`): a stage with `statuses.review` shows "Client approved" (normal Finish) and "Client wants changes". Each round is a `revisions` record (server-written only, via `POST /api/pc/revise` and `/api/pc/revise/decide` in `pb_hooks/lib/rev.js`); `tasks.rev` holds the open round. Limit per client in `clients.rev_limit` (0 = 3, 99 = unlimited); over the limit an admin/manager picks charge or free. Logs made during a round carry `work_logs.rev`; rework for our own mistake gets `nokpi` (hours count, KPI doesn't). Report: Timesheet → Revisions.
- Client approval links (`src/approvals.js`): on a review stage "🔗 Send client link" picks task files/links + a message; the client opens `/a.html#TOKEN` (built from `src/approvepage.html`) without login. Approve finishes the stage (`pc.finishStage` with `client:true`, 0 h allowed); Request changes opens a revision round (`rev.revise`, reason client) with the client's files. Records in `approvals` (server-written only, `pb_hooks/lib/ap.js`); only files listed in the link can be downloaded; a new link or a stage move closes the old one.
- Client satisfaction (`src/approvals.js` + `ap.rate`): after approving, the client may give 1 to 5 stars and a comment (once per link, within 30 days), stored in `approvals.rating` / `rating_note` / `rated_at`. Shown on the task; averages and latest comments on the client and client list for admin/manager. Not shown in client-facing reports.
- Monthly client report (`src/monthly.js`): "Monthly report" tab on a client (admin/manager), preview + PDF built in the browser: completed in the month, package progress, waiting for client approval, on hold, coming up (to the end of the following month); the last three are as of the day it is made. Client link: `/r.html#TOKEN` (built from `src/reportpage.html`), no login; `monthly_links` keeps a copy of the report as built by `mrDoc` (one per client and month; Update link puts a new copy on the same address), written only by `POST /api/pc/mr` and `/api/pc/mr/stop` (`pb_hooks/lib/mr.js`, admin/manager). Preview, PDF and link all come from `mrDoc`. Client-facing: never add staff names, hours, costs or internal notes (the owner asked for no hours).
- Leave (`src/leave.js` + `pb_hooks/lib/leave.js`): collection `leaves`, written only by `POST /api/pc/leave`. Weekly KPI and hours for a week = `kpiOf(u,wk)` / `capOf(u,wk)` (never `u.kpi` / `u.cap` directly): working week is Monday to Saturday, holidays and approved leave shrink both; the server does the same sums. Everyone gets days off from `GET /api/pc/leave/days`, without type or note.
- Captions and scripts (`src/copy.js`): collection `copies` (per task, `km` + `en` + hashtags), loaded per task, section in the task window. Approval only through `POST /api/pc/copy`; a non-manager edit clears it (main.pb.js). Platform limits in `CP_LIMIT`. No AI service: "Copy a prompt" only fills the clipboard. The approval-link window can add captions to the client message.
- On hold (`src/hold.js`): `tasks.hold_note` / `hold_at`, set in the task window; the client sees the reason; the tasks hook clears it on a stage move or finish.
- Post link (`src/postlink.js` + `pc.checkLink`): a stage with `statuses.needs_link` (Ready to post; Settings → Stages) can't be passed by any forward move or Finish until `tasks.post_link` is a web address. Moving back is free.
- Rules: every collection rule that looks at `@request.auth` must start with `@request.auth.id != "" && (…)` (migration 1767500100). Without it `plan ~ @request.auth.id` or `helpers.id ?= @request.auth.id` is true for visitors who are not logged in.
- Syncing (`src/live.js` `cachedList` + `src/sync.js`): tasks, comments, attachments and work logs are cached in the browser; a reload fetches only records with `updated` since the last one (15 s margin). Deletes come through realtime (`dropFromCache`); a count check every 2 min and a full load every 10 min are the safety net, so every synced collection needs an `updated` autodate (migration 1767600100). `loadAll` runs one at a time (`sync.js`); realtime echoes of our own writes are skipped; while someone types or has changed an open window, other people's changes wait (`userBusy`), and `keepRender` keeps scroll, focus and typed text.
- Shoot mode works offline: changes queue in localStorage (`pc_shotq`) and `pb_public/sw.js` keeps shot pictures.
- `pb_hooks/lib/gear.js`: equipment for shoots (packing list, check-out/in, status, reminders). `tasks.gear` is written only by `POST /api/pc/gear`. Supervisors and assistant managers can add items (`equipment.pending`) or ask for more (`req_qty`); only admin/manager approve or reject (`ask` / `approve` / `reject` actions of `/api/pc/gear`). Waiting items can't be packed or checked out.
- `pb_hooks/main.pb.js` + `pb_hooks/lib/pc.js`: server code (notifications, report numbers, repeating tasks, Telegram bot, 08:00 summary, note reminders). Each hook must `require()` the lib inside the handler.
- `pb_migrations/`: database changes. Never edit a migration that has shipped; add a new file with a higher timestamp for every schema change.
- `schema/`: reference copy of the tables and rules.

## Working with the owner
- The owner is not a developer. They often ask "what do you suggest?" and answer "follow u": then build the recommended option with sensible defaults, say the assumptions in one line, test, commit, push, and report in plain language (what changed, what was tested, the NAS command). Ask only when it is truly their decision (money, policy, who may do what).
- Open ideas and reminders live in `docs/BACKLOG.md`; update it when something is decided or built.
- When they report an error, ask for a screenshot of it and of the PocketBase log entry (dashboard → Logs, filter `level > 0`, with "Include requests by superusers" on). Log times are UTC; Cambodia is UTC+7.
- Test only on the local test copy with test accounts; never sign in to or notify real staff. The live site may be read anonymously (e.g. `/api/health`, checking that collections return 0 records without login).

## Git and GitHub: Claude handles all of it
- The owner does not use git. Claude commits, pushes and merges everything; the owner's only step is the NAS update.
- `main` is what the NAS runs. The owner has given standing permission to commit and push finished, tested work to `main`.
- If a session starts on another branch (e.g. `claude/...`), finish and test there, then merge it into `main` yourself (rebase or fast-forward, no merge commits needed), push `main`, and delete the work branch. Never leave work on an unmerged branch or in an open pull request without telling the owner.
- Before starting, `git fetch` and make sure `main` is current; before ending, `git status` must be clean and `origin/main` must have the commit. Then give the owner the NAS command.
- Use `gh api` (REST) for GitHub; GraphQL is not available in cloud sessions.

## Local test copy
- `sh tools/dev/dev.sh start` (downloads PocketBase 0.26.6 once, builds, starts on 127.0.0.1:8099), then `sh tools/dev/dev.sh seed` (users adm1, mgr1, asst1, sup1, staffa, staffb with a random password in `tools/dev/.pb/users.json`; add `big` for ~6000 work logs to test speed), then `sh tools/dev/dev.sh check` (browser checks with the preinstalled Playwright). `stop` and `reset` as named. All of it lives in the git-ignored `tools/dev/.pb/`.
- Add a check to `tools/dev/check.js` for every bug that reaches the owner.

## Releasing
1. Change, rebuild, test, commit, push to `main`.
2. The owner runs on the NAS: `sudo sh /DATA/AppData/pocketbase/app/update.sh pocketbase` (git pull + container restart).
3. Data lives in `/DATA/AppData/pocketbase/pb_data` and is never touched by updates.

## Rules
- Times for jobs are Cambodia time (UTC+7), computed in `pc.ict()`, never from the server clock.
- Never put tokens or passwords in the repository. The Telegram token is the container env var `TELEGRAM_BOT_TOKEN`.
