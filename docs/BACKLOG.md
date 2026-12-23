# Backlog

Ideas discussed with the owner but not built yet, and reminders. Public repo: no names, prices or private links here.
Newest decisions first. When one is built, move it to "Done" with the commit.

## Waiting for a decision
- **Managers move tasks to any stage.** Today only admins skip the position limit for "Move to stage" and board drag
  (`pc.checkMove` / `userSees` on the server, `seesStage` / `canMoveTo` in `src/workflow.js`). Finish has no limit.
  Ask: managers only, or assistant managers too? Saved for later by the owner.

## Ideas offered, not chosen yet
- **Proposals phase 3**: more on top of `src/proposals.js` (owner to say which parts matter most).
- **Monthly client report**: one page per client per month (tasks done, posts, shoots, hours, revisions), to send to the client.
- **Leave / attendance**: days off and attendance, feeding into KPI capacity.
- **Copywriter tool**: captions and scripts per task, in Khmer and English.
- **Creative handbook**: a creative-standards chapter set alongside the company handbook.

## Reminders for the owner
- Set the price on the "Extra round of revisions" block in Proposals → Library (starter blocks ship without prices).
- After every push: run the NAS update, then ask staff to reload the app once.

## Done (recent)
- 6048f96 Faster syncing; nobody is interrupted while typing.
- e815405 Move to stage only offers allowed stages; planned people see task files.
- 21bd216 Client approval links; login required in every collection rule (security fix).
- 2a4f1d7 Equipment requests with manager approval.
- 290d6e4 Revision rounds.
