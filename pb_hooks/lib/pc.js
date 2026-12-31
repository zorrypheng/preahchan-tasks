// Shared helpers for the Preahchan Tasks server hooks.
// PocketBase runs each hook in its own sandbox, so every hook loads this file with require().

const TZ_OFFSET_HOURS = 7 // Cambodia (UTC+7, no daylight saving)

const TEXT = {
  en: {
    duereq: "📅 {by} asks to move the due date of <b>{title}</b>\n{from} → {to} (+{n} days)\nReason: {why}",
    duechanged: "📅 {by} moved the due date of <b>{title}</b>\n{from} → {to} (+{n} days)\nReason: {why}",
    dueset: "📅 {by} moved the due date of <b>{title}</b>\n{from} → {to}\nReason: {why}",
    dueok: "✅ {by} approved the new date of <b>{title}</b>: {to}",
    dueno: "❌ {by} did not approve a new date for <b>{title}</b>. It stays {from}.",
    dr_client: "Client delay", dr_files: "Waiting for files", dr_shoot: "Shoot moved", dr_work: "More work than planned", dr_other: "Other",
    btnDueOk: "✅ Approve", btnDueNo: "❌ Reject", dueApproved: "Approved", dueRejected: "Rejected",
    dueDoneTask: "This task is already finished.", duePick: "Pick a different date.", duePast: "The new date can't be in the past.", dueWhy: "Choose a reason and write a short note.",
    dueWaiting: "Someone else's request for this task is still waiting.", dueUseButton: "To move the due date later, open the task and press Change date.",
    delreq: "{by} asks to delete the task <b>{title}</b>.{reason}",
    delok: "{by} deleted <b>{title}</b>, as you asked.",
    delno: "{by} kept <b>{title}</b>. Your delete request was declined.",
    reasonL: "\nReason: {r}", btnDel: "Delete task", btnKeep: "Keep task", taskDeleted: "Task deleted", taskKept: "Task kept", delGone: "This request was already handled.",
    assigned: "New task from {by}: <b>{title}</b>\nDue {due} · Est {est} h",
    comment: "{by} commented on <b>{title}</b>:\n{text}",
    file: "{by} shared a company file: <b>{name}</b>",
    note: "{by} shared a note with you: <b>{title}</b>",
    rep: "{by} submitted a weekly report for {week}: {n} stages · {h} h.", repdue: "📝 Your weekly report for {week} hasn't been sent yet. Please send it in the app today.",
    repok: "{by} approved your weekly report for {week}.",
    repback: "{by} sent back your weekly report for {week}:\n<b>{comment}</b>",
    noteRemind: "Note reminder: <b>{title}</b>",
    overdue: "Overdue: <b>{title}</b>",
    dueTom: "Due tomorrow: <b>{title}</b>",
    morning: "Good morning, {name}. Here is your day:",
    nothing: "Nothing due today.",
    overdueTag: "(overdue)",
    team: "Overdue in your team:",
    start: "Start", done: "Mark as done", open: "Open the app", approve: "Approve",
    hoursQ: "How many hours did you spend on <b>{title}</b>?",
    markedDone: "Marked as done · {h} h logged",
    started: "Started",
    linked: "Connected. Hi {name}, you will get your tasks, reminders and reports here.",
    unknown: "Open the Preahchan Tasks app, tap your avatar, then Connect Telegram. Send the code it shows you here.",
    badCode: "That code did not work. Open the app and tap Connect Telegram again for a new code.",
    approved: "Approved", notAllowed: "You can't do that.",
    kpi: "This week: {n} of {kpi} stages finished · {h} of {cap} hours logged.",
    leavereq: "🌴 {by} asks for leave: {when}", leaveok: "✅ {by} approved leave: {when}", leaveno: "❌ {by} didn't approve leave: {when}{comment}", leaveoff: "{by} cancelled leave: {when}",
    leaveNo: "You can't do that with this leave.", leaveDates: "Check the dates. A half day is one day only.", leaveRange: "Those dates are too far back, too far ahead, or longer than 60 days.",
    leaveNoWork: "There are no working days in those dates (Sundays and holidays don't need leave).", leaveOverlap: "There is already leave on some of those days.", leaveDone: "This request was already answered or cancelled.", leaveWhy: "Write why it isn't approved.",
    meet: "Meeting with <b>{client}</b> today: {title}", shootWeek: "🎬 <b>Shooting schedule · {a} – {b}</b>", shootNone: "No shoots planned next week.",
    shootUnsched: "⚠️ <b>Not scheduled yet:</b>", shootAdded: "➕ New shoot: <b>{t}</b> · {w}", shootMoved: "🔄 Shoot changed: <b>{t}</b> → {w}", shootRemoved: "❌ Shoot removed: <b>{t}</b> (was {w})",
    shootTomorrow: "🎬 Tomorrow {time} shoot: <b>{title}</b>{place}{bring}", shootToday: "🎬 Shoots today:", groupOk: "✅ This group is connected. The shooting schedule will be posted here every Sunday at 18:00.", groupBad: "That code is wrong or has expired. Make a new one in Settings → Telegram group.", postToday: "📣 Post today: <b>{title}</b> · {time} · {pf}", teamlog: "{by} finished {s} for the team on <b>{title}</b> · you: {h} h. If that's wrong, fix it in the app today.", teamSame: "Everyone on this stage gets the same hours.", badDay: "Pick a day from the last {n} days, not in the future.", docedit: "✏️ {name} edited the description of <b>{title}</b> through the shared link.", auto: "⚙️ {rule}: <b>{title}</b>", apNeed: "Choose at least one file or write a message.", ap_view: "👀 The client opened the approval link for <b>{title}</b>.", ap_ok: "✅ {name} approved <b>{title}</b> through the link.{fail}", ap_changes: "🔁 {name} asked for changes on <b>{title}</b>: {comment}{fail}", ap_rate: "⭐ {name} rated <b>{title}</b>: {comment}", ap_fail: " It couldn't move on by itself; please do it in the app.", rev: "🔁 Revision {n} for <b>{title}</b> ({s}, due {due}): {note}", revover: "⚠️ <b>{title}</b>: revision {n} is over the {lim} included for {client}. Charge or free? Decide in the task.", revNotReview: "Only a review stage can send a task back for changes.", revNote: "Write what needs to change.", revStage: "Pick an earlier stage to send it back to.", revWhyFree: "Write why this round is free.", prop_view1: "👀 <b>{client}</b> opened your proposal for the first time.", prop_view: "👀 <b>{client}</b> opened the proposal again ({n} views).", prop_accept: "🎉 <b>{client}</b> accepted the proposal! Signed by {name}{pkg}.", prop_ask: "💬 {name} (<b>{client}</b>) about the proposal: {msg}", prop_follow: "⏰ <b>{client}</b> last opened the proposal on {day} and hasn't answered. Time to follow up.", prop_unopened: "⏰ <b>{client}</b> hasn't opened the proposal sent on {day}. Check that they received the link.", prop_expired: "⌛ The proposal for <b>{client}</b> has expired. Make a new link if they are still interested.", hbook: "📘 {by} updated the handbook ({title}). Please read it in the app and confirm.", backupdue: "💾 Time for the weekly backup: open the app → Backup → Download spreadsheet.", sbask: "🎞 {by} asks you to approve the storyboard of <b>{title}</b>.", cpask: "✍️ {by} asks you to approve the captions / script of <b>{title}</b>.", cpok: "✅ {by} approved a caption / script of <b>{title}</b>.", sbok: "✅ {by} approved the storyboard of <b>{title}</b>.", shotsMust: "{n} must-have shots are not marked Shot or Skipped yet (in the task, under Shot list). A manager can finish anyway.", shotsLine: "{n} shots", shotsMustL: "must-have: {a}", gearmiss: "🎒 {by} checked in the equipment of <b>{title}</b>. Not right: {items}", gearback: "🎒 Please check in the equipment you took for <b>{title}</b>: in the task, under Equipment → Check in.", gearlate: "🎒 Equipment for <b>{title}</b> is still out ({by}). The shoot was {day}.", gearOut: "Check in the equipment first (in the task, under Equipment). A manager can finish anyway.", gearIsOut: "The equipment is out. Check it in first.", gearNotOut: "This equipment is not checked out.", gearWhoIn: "Only the person who checked it out, or a manager, can check it in.", gearNone: "Tick at least one item.", gearBadItem: "An item on the list no longer exists. Open the list again.", gearPendingItem: "An item on the list is still waiting for approval. Remove it or ask a manager to approve it.", gearReqWait: "This item is still waiting for approval.", gearReqSame: "That is already the number we have.", gearReqNone: "There is nothing to approve.", gearreq: "🎒 {by} asks to add <b>{name}</b> ×{qty}{note}. Approve it in Equipment.", gearreqmore: "🎒 {by} asks for more <b>{name}</b>: {from} → {qty}{note}. Approve it in Equipment.", gearok: "✅ {by} approved <b>{name}</b> ({qty}).", gearno: "❌ {by} didn't approve <b>{name}</b>{note}.", projectsH: "Your projects:", lateN: "{n} overdue", finish: "Finish: {s}", turn: "{by} finished {prev}. Your turn: <b>{title}</b> · {s}\nDue {due}",
    pickInApp: "Open the app to choose who does the next stage.", finishedStage: "Finished {s} · {h} h logged", finishedRec: "Finished {s}",
    nudgeSave: "Worked on these today? Save your hours in My day:", nudge: "Today you logged {h} h across {n} stages.", nudgeNone: "You haven't logged any hours today. Anything missing?", nudgeOk: "Thanks! Anything missing? You can still log it in the app.",
    hoursNeeded: "Enter the hours you spent.", nextNeeded: "Choose who does the next stage.", notYours: "Only the person on this stage, or a manager, can finish it.",
    next: "Next: {s}", movedTo: "Moved to {s}", cantMove: "Your position can't move tasks to {s}.", lastStep: "This task is already at its last status.",
    linkNeeded: "Add the link to the published post before this task leaves {s}.", pfNeeded: "Choose where it was posted and add the link before this task leaves {s}.", linkPfNeeded: "Add the {p} post link before this task leaves {s}.", linkPfBad: "That is not a {p} link. Paste the address of the post on {p}.", noPostMgr: "Only an admin or manager can mark a task as not posting.", linkBad: "That is not a web link. Paste the address of the post (it starts with https://).", linkInApp: "Open the app and add the link to the published post to finish this stage.",
    handoff: "<b>{title}</b> is now at {s}. Open the app to hand it to someone who handles {s}."
  },
  km: {
    duereq: "📅 {by} សុំប្តូរថ្ងៃកំណត់នៃ <b>{title}</b>\n{from} → {to} (+{n} ថ្ងៃ)\nមូលហេតុ៖ {why}",
    duechanged: "📅 {by} បានប្តូរថ្ងៃកំណត់នៃ <b>{title}</b>\n{from} → {to} (+{n} ថ្ងៃ)\nមូលហេតុ៖ {why}",
    dueset: "📅 {by} បានប្តូរថ្ងៃកំណត់នៃ <b>{title}</b>\n{from} → {to}\nមូលហេតុ៖ {why}",
    dueok: "✅ {by} បានអនុម័តថ្ងៃថ្មីនៃ <b>{title}</b>៖ {to}",
    dueno: "❌ {by} មិនបានអនុម័តថ្ងៃថ្មីសម្រាប់ <b>{title}</b> ទេ។ ថ្ងៃកំណត់នៅ {from} ដដែល។",
    dr_client: "អតិថិជនយឺត", dr_files: "រង់ចាំឯកសារ", dr_shoot: "ប្តូរថ្ងៃថត", dr_work: "ការងារច្រើនជាងគ្រោង", dr_other: "ផ្សេងៗ",
    btnDueOk: "✅ អនុម័ត", btnDueNo: "❌ បដិសេធ", dueApproved: "បានអនុម័ត", dueRejected: "បានបដិសេធ",
    dueDoneTask: "ភារកិច្ចនេះបានបញ្ចប់ហើយ។", duePick: "សូមជ្រើសថ្ងៃផ្សេង។", duePast: "ថ្ងៃថ្មីមិនអាចជាថ្ងៃកន្លងមកទេ។", dueWhy: "សូមជ្រើសមូលហេតុ ហើយសរសេរកំណត់ចំណាំខ្លី។",
    dueWaiting: "សំណើរបស់អ្នកផ្សេងសម្រាប់ភារកិច្ចនេះកំពុងរង់ចាំ។", dueUseButton: "ដើម្បីពន្យារថ្ងៃកំណត់ សូមបើកភារកិច្ច ហើយចុច ប្តូរថ្ងៃ។",
    delreq: "{by} សុំលុបភារកិច្ច <b>{title}</b>។{reason}",
    delok: "{by} បានលុប <b>{title}</b> តាមសំណើរបស់អ្នក។",
    delno: "{by} បានរក្សាទុក <b>{title}</b>។ សំណើលុបរបស់អ្នកមិនត្រូវបានយល់ព្រមទេ។",
    reasonL: "\nមូលហេតុ៖ {r}", btnDel: "លុបភារកិច្ច", btnKeep: "រក្សាទុកភារកិច្ច", taskDeleted: "បានលុបភារកិច្ច", taskKept: "បានរក្សាទុកភារកិច្ច", delGone: "សំណើនេះត្រូវបានដោះស្រាយរួចហើយ។",
    assigned: "ភារកិច្ចថ្មីពី {by}៖ <b>{title}</b>\nកំណត់ {due} · ប៉ាន់ស្មាន {est} ម៉ោង",
    comment: "{by} បានផ្តល់មតិលើ <b>{title}</b>៖\n{text}",
    file: "{by} បានចែករំលែកឯកសារក្រុមហ៊ុន៖ <b>{name}</b>",
    note: "{by} បានចែករំលែកកំណត់ចំណាំជាមួយអ្នក៖ <b>{title}</b>",
    rep: "{by} បានដាក់របាយការណ៍ប្រចាំសប្តាហ៍សម្រាប់ {week}៖ ដំណាក់កាល {n} · {h} ម៉ោង។", repdue: "📝 របាយការណ៍ប្រចាំសប្តាហ៍របស់អ្នកសម្រាប់ {week} មិនទាន់បានផ្ញើនៅឡើយ។ សូមផ្ញើក្នុងកម្មវិធីថ្ងៃនេះ។",
    repok: "{by} បានអនុម័តរបាយការណ៍របស់អ្នកសម្រាប់ {week}។",
    repback: "{by} បានបញ្ជូនរបាយការណ៍របស់អ្នកសម្រាប់ {week} ត្រឡប់៖\n<b>{comment}</b>",
    noteRemind: "រំលឹកកំណត់ចំណាំ៖ <b>{title}</b>",
    overdue: "ហួសកំណត់៖ <b>{title}</b>",
    dueTom: "កំណត់ថ្ងៃស្អែក៖ <b>{title}</b>",
    morning: "អរុណសួស្តី {name}។ នេះជាការងារថ្ងៃនេះ៖",
    nothing: "គ្មានភារកិច្ចកំណត់ថ្ងៃនេះទេ។",
    overdueTag: "(ហួសកំណត់)",
    team: "ភារកិច្ចហួសកំណត់ក្នុងក្រុមរបស់អ្នក៖",
    start: "ចាប់ផ្តើម", done: "សម្គាល់ថារួចរាល់", open: "បើកកម្មវិធី", approve: "អនុម័ត",
    hoursQ: "តើអ្នកចំណាយពេលប៉ុន្មានម៉ោងលើ <b>{title}</b>?",
    markedDone: "បានសម្គាល់ថារួចរាល់ · បានកត់ត្រា {h} ម៉ោង",
    started: "បានចាប់ផ្តើម",
    linked: "បានភ្ជាប់ហើយ។ សួស្តី {name} អ្នកនឹងទទួលភារកិច្ច ការរំលឹក និងរបាយការណ៍នៅទីនេះ។",
    unknown: "បើកកម្មវិធី Preahchan Tasks ចុចរូបគណនី រួចចុច ភ្ជាប់ Telegram។ ផ្ញើលេខកូដដែលវាបង្ហាញមកទីនេះ។",
    badCode: "លេខកូដនេះមិនដំណើរការទេ។ សូមបើកកម្មវិធី ហើយចុច ភ្ជាប់ Telegram ម្តងទៀត។",
    approved: "បានអនុម័ត", notAllowed: "អ្នកមិនអាចធ្វើបែបនេះបានទេ។",
    leavereq: "🌴 {by} សុំច្បាប់៖ {when}", leaveok: "✅ {by} បានអនុម័តច្បាប់៖ {when}", leaveno: "❌ {by} មិនបានអនុម័តច្បាប់៖ {when}{comment}", leaveoff: "{by} បានលុបចោលច្បាប់៖ {when}",
    leaveNo: "អ្នកមិនអាចធ្វើការនេះជាមួយច្បាប់នេះទេ។", leaveDates: "សូមពិនិត្យកាលបរិច្ឆេទ។ កន្លះថ្ងៃគឺសម្រាប់តែមួយថ្ងៃ។", leaveRange: "កាលបរិច្ឆេទនេះចាស់ពេក ឆ្ងាយពេក ឬវែងជាង ៦០ ថ្ងៃ។",
    leaveNoWork: "គ្មានថ្ងៃធ្វើការក្នុងកាលបរិច្ឆេទនេះទេ (ថ្ងៃអាទិត្យ និងថ្ងៃបុណ្យមិនត្រូវសុំច្បាប់ទេ)។", leaveOverlap: "មានច្បាប់រួចហើយលើថ្ងៃខ្លះ។", leaveDone: "សំណើនេះបានឆ្លើយ ឬលុបចោលរួចហើយ។", leaveWhy: "សូមសរសេរមូលហេតុដែលមិនអនុម័ត។",
    kpi: "សប្តាហ៍នេះ៖ បានបញ្ចប់ {n} នៃ {kpi} ដំណាក់កាល · បានកត់ត្រា {h} នៃ {cap} ម៉ោង។",
    meet: "ប្រជុំជាមួយ <b>{client}</b> ថ្ងៃនេះ៖ {title}", shootWeek: "🎬 <b>កាលវិភាគថត · {a} – {b}</b>", shootNone: "គ្មានការថតគ្រោងទុកសប្តាហ៍ក្រោយ។",
    shootUnsched: "⚠️ <b>មិនទាន់កំណត់ថ្ងៃ៖</b>", shootAdded: "➕ ការថតថ្មី៖ <b>{t}</b> · {w}", shootMoved: "🔄 ផ្លាស់ប្តូរការថត៖ <b>{t}</b> → {w}", shootRemoved: "❌ លុបការថត៖ <b>{t}</b> (ពីមុន {w})",
    shootTomorrow: "🎬 ថ្ងៃស្អែក {time} ថត៖ <b>{title}</b>{place}{bring}", shootToday: "🎬 ការថតថ្ងៃនេះ៖", groupOk: "✅ ក្រុមនេះបានភ្ជាប់។ កាលវិភាគថតនឹងផ្ញើនៅទីនេះរៀងរាល់ថ្ងៃអាទិត្យ ម៉ោង 18:00។", groupBad: "លេខកូដខុស ឬផុតកំណត់។ បង្កើតថ្មីនៅ ការកំណត់ → ក្រុម Telegram។", postToday: "📣 ប៉ុស្តិ៍ថ្ងៃនេះ៖ <b>{title}</b> · {time} · {pf}", teamlog: "{by} បានបញ្ចប់ {s} ជំនួសក្រុមលើ <b>{title}</b> · អ្នក៖ {h} ម៉ោង។ បើខុស សូមកែក្នុងកម្មវិធីថ្ងៃនេះ។", teamSame: "អ្នកទាំងអស់ក្នុងដំណាក់កាលនេះទទួលម៉ោងដូចគ្នា។", badDay: "សូមជ្រើសថ្ងៃក្នុងរយៈ {n} ថ្ងៃចុងក្រោយ មិនមែនថ្ងៃអនាគតទេ។", docedit: "✏️ {name} បានកែការពិពណ៌នានៃ <b>{title}</b> តាមតំណដែលបានចែករំលែក។", auto: "⚙️ {rule}៖ <b>{title}</b>", apNeed: "សូមជ្រើសឯកសារយ៉ាងហោចណាស់មួយ ឬសរសេរសារ។", ap_view: "👀 អតិថិជនបានបើកតំណអនុម័តសម្រាប់ <b>{title}</b>។", ap_ok: "✅ {name} បានអនុម័ត <b>{title}</b> តាមតំណ។{fail}", ap_changes: "🔁 {name} ស្នើឱ្យកែ <b>{title}</b>៖ {comment}{fail}", ap_rate: "⭐ {name} បានវាយតម្លៃ <b>{title}</b>៖ {comment}", ap_fail: " វាមិនអាចបន្តដោយខ្លួនឯងបានទេ សូមធ្វើក្នុងកម្មវិធី។", rev: "🔁 ការកែលើកទី {n} សម្រាប់ <b>{title}</b> ({s}, កំណត់ {due})៖ {note}", revover: "⚠️ <b>{title}</b>៖ ការកែលើកទី {n} លើសពី {lim} ដងដែលរួមបញ្ចូលសម្រាប់ {client}។ គិតថ្លៃ ឬឥតគិតថ្លៃ? សម្រេចក្នុងភារកិច្ច។", revNotReview: "មានតែដំណាក់កាលពិនិត្យប៉ុណ្ណោះដែលអាចបញ្ជូនភារកិច្ចត្រឡប់ទៅកែ។", revNote: "សូមសរសេរអ្វីដែលត្រូវកែ។", revStage: "សូមជ្រើសដំណាក់កាលមុនដើម្បីបញ្ជូនត្រឡប់។", revWhyFree: "សូមសរសេរមូលហេតុដែលលើកនេះឥតគិតថ្លៃ។", prop_view1: "👀 <b>{client}</b> បានបើកសំណើរបស់អ្នកជាលើកដំបូង។", prop_view: "👀 <b>{client}</b> បានបើកសំណើម្តងទៀត ({n} ដង)។", prop_accept: "🎉 <b>{client}</b> បានទទួលយកសំណើ! ចុះហត្ថលេខាដោយ {name}{pkg}។", prop_ask: "💬 {name} (<b>{client}</b>) អំពីសំណើ៖ {msg}", prop_follow: "⏰ <b>{client}</b> បានបើកសំណើចុងក្រោយថ្ងៃ {day} ហើយមិនទាន់ឆ្លើយ។ ដល់ពេលតាមដាន។", prop_unopened: "⏰ <b>{client}</b> មិនទាន់បើកសំណើដែលបានផ្ញើថ្ងៃ {day}។ សូមពិនិត្យថាពួកគេបានទទួលតំណ។", prop_expired: "⌛ សំណើសម្រាប់ <b>{client}</b> បានផុតកំណត់។ បង្កើតតំណថ្មី បើពួកគេនៅចាប់អារម្មណ៍។", hbook: "📘 {by} បានកែសៀវភៅណែនាំ ({title})។ សូមអានក្នុងកម្មវិធី ហើយបញ្ជាក់។", backupdue: "💾 ដល់ពេលបម្រុងទុកប្រចាំសប្តាហ៍៖ បើកកម្មវិធី → បម្រុងទុក → ទាញយកសៀវភៅបញ្ជី។", sbask: "🎞 {by} សុំឱ្យអ្នកអនុម័តស្តូរីបតនៃ <b>{title}</b>។", cpask: "✍️ {by} សុំឱ្យអ្នកអនុម័ត caption / ស្គ្រីបនៃ <b>{title}</b>។", cpok: "✅ {by} បានអនុម័ត caption / ស្គ្រីបនៃ <b>{title}</b>។", sbok: "✅ {by} បានអនុម័តស្តូរីបតនៃ <b>{title}</b>។", shotsMust: "ការថតចាំបាច់ {n} មិនទាន់សម្គាល់ថា ថតរួច ឬ រំលង (ក្នុងភារកិច្ច ផ្នែក បញ្ជីការថត)។ អ្នកគ្រប់គ្រងអាចបញ្ចប់ដដែល។", shotsLine: "{n} ការថត", shotsMustL: "ចាំបាច់៖ {a}", gearmiss: "🎒 {by} បានប្រគល់ឧបករណ៍នៃ <b>{title}</b>។ មិនត្រឹមត្រូវ៖ {items}", gearback: "🎒 សូមប្រគល់ឧបករណ៍ដែលអ្នកបានយកសម្រាប់ <b>{title}</b>៖ ក្នុងភារកិច្ច ផ្នែក ឧបករណ៍ → ប្រគល់។", gearlate: "🎒 ឧបករណ៍សម្រាប់ <b>{title}</b> នៅមិនទាន់ប្រគល់ ({by})។ ការថតគឺ {day}។", gearOut: "សូមប្រគល់ឧបករណ៍ជាមុនសិន (ក្នុងភារកិច្ច ផ្នែក ឧបករណ៍)។ អ្នកគ្រប់គ្រងអាចបញ្ចប់ដដែល។", gearIsOut: "ឧបករណ៍កំពុងនៅខាងក្រៅ។ សូមប្រគល់ជាមុនសិន។", gearNotOut: "ឧបករណ៍នេះមិនទាន់បានយកចេញទេ។", gearWhoIn: "មានតែអ្នកដែលបានយកចេញ ឬអ្នកគ្រប់គ្រងប៉ុណ្ណោះដែលអាចប្រគល់។", gearNone: "សូមធីកយ៉ាងហោចណាស់មួយ។", gearBadItem: "ឧបករណ៍មួយក្នុងបញ្ជីលែងមានហើយ។ សូមបើកបញ្ជីម្តងទៀត។", gearPendingItem: "ឧបករណ៍មួយក្នុងបញ្ជីកំពុងរង់ចាំការអនុម័ត។ សូមដកវាចេញ ឬសុំអ្នកគ្រប់គ្រងអនុម័ត។", gearReqWait: "ឧបករណ៍នេះកំពុងរង់ចាំការអនុម័ត។", gearReqSame: "នោះជាចំនួនដែលយើងមានស្រាប់។", gearReqNone: "គ្មានអ្វីត្រូវអនុម័តទេ។", gearreq: "🎒 {by} សុំបន្ថែម <b>{name}</b> ×{qty}{note}។ សូមអនុម័តនៅ ឧបករណ៍។", gearreqmore: "🎒 {by} សុំបន្ថែម <b>{name}</b>៖ {from} → {qty}{note}។ សូមអនុម័តនៅ ឧបករណ៍។", gearok: "✅ {by} បានអនុម័ត <b>{name}</b> ({qty})។", gearno: "❌ {by} មិនបានអនុម័ត <b>{name}</b>{note}។", projectsH: "គម្រោងរបស់អ្នក៖", lateN: "ហួសកំណត់ {n}", finish: "បញ្ចប់៖ {s}", turn: "{by} បានបញ្ចប់ {prev}។ វេនរបស់អ្នក៖ <b>{title}</b> · {s}\nកំណត់ {due}",
    pickInApp: "បើកកម្មវិធីដើម្បីជ្រើសអ្នកធ្វើដំណាក់កាលបន្ទាប់។", finishedStage: "បានបញ្ចប់ {s} · បានកត់ត្រា {h} ម៉ោង", finishedRec: "បានបញ្ចប់ {s}",
    nudgeSave: "បានធ្វើការលើភារកិច្ចទាំងនេះថ្ងៃនេះទេ? សូមរក្សាទុកម៉ោងនៅ ថ្ងៃនេះរបស់ខ្ញុំ៖", nudge: "ថ្ងៃនេះអ្នកបានកត់ត្រា {h} ម៉ោង ក្នុង {n} ដំណាក់កាល។", nudgeNone: "ថ្ងៃនេះអ្នកមិនទាន់កត់ត្រាម៉ោងទេ។ មានអ្វីខ្វះទេ?", nudgeOk: "អរគុណ! មានអ្វីខ្វះទេ? អ្នកនៅតែអាចកត់ត្រាក្នុងកម្មវិធី។",
    hoursNeeded: "សូមបញ្ចូលម៉ោងដែលអ្នកបានចំណាយ។", nextNeeded: "សូមជ្រើសអ្នកធ្វើដំណាក់កាលបន្ទាប់។", notYours: "មានតែអ្នកនៅដំណាក់កាលនេះ ឬអ្នកគ្រប់គ្រងទេ ដែលអាចបញ្ចប់វាបាន។",
    next: "បន្ទាប់៖ {s}", movedTo: "បានផ្លាស់ទៅ {s}", cantMove: "តួនាទីរបស់អ្នកមិនអាចផ្លាស់ភារកិច្ចទៅ {s} បានទេ។", lastStep: "ភារកិច្ចនេះនៅស្ថានភាពចុងក្រោយហើយ។",
    pfNeeded: "សូមជ្រើសបណ្តាញ ហើយបញ្ចូលតំណ មុនពេលភារកិច្ចចេញពី {s}។", linkPfNeeded: "សូមបញ្ចូលតំណប៉ុស្តិ៍ {p} មុនពេលភារកិច្ចចេញពី {s}។", linkPfBad: "នេះមិនមែនជាតំណ {p} ទេ។ សូមបិទភ្ជាប់អាសយដ្ឋានប៉ុស្តិ៍លើ {p}។", noPostMgr: "មានតែអ្នកគ្រប់គ្រងប្រព័ន្ធ ឬអ្នកគ្រប់គ្រងទេ ដែលអាចកំណត់ថាមិនបង្ហោះ។", linkNeeded: "សូមបញ្ចូលតំណប៉ុស្តិ៍ដែលបានបង្ហោះ មុនពេលភារកិច្ចចេញពី {s}។", linkBad: "នេះមិនមែនជាតំណគេហទំព័រទេ។ សូមបិទភ្ជាប់អាសយដ្ឋានប៉ុស្តិ៍ (ចាប់ផ្តើមដោយ https://)។", linkInApp: "បើកកម្មវិធី ហើយបញ្ចូលតំណប៉ុស្តិ៍ដែលបានបង្ហោះ ដើម្បីបញ្ចប់ដំណាក់កាលនេះ។",
    handoff: "<b>{title}</b> ឥឡូវនៅ {s}។ សូមបើកកម្មវិធីដើម្បីប្រគល់ទៅអ្នកទទួលខុសត្រូវ {s}។"
  }
}

function esc(s) { return String(s == null ? "" : s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])) }
function fill(tpl, vals) { return tpl.replace(/\{(\w+)\}/g, (m, k) => (vals[k] == null ? "" : String(vals[k]))) }
function round2(n) { return Math.round((n || 0) * 100) / 100 }
// JSON fields come back from records as raw JSON text
function jsonOf(rec, field) { try { const s = rec.getString(field); return s ? JSON.parse(s) : null } catch (e) { return null } }

module.exports = {
  esc, fill, round2, jsonOf,

  // Current time in Cambodia, independent of the server's timezone
  ict() {
    const d = new Date(Date.now() + TZ_OFFSET_HOURS * 3600000)
    const s = d.toISOString()
    return { date: s.slice(0, 10), hm: s.slice(11, 16), stamp: s.slice(0, 10) + "T" + s.slice(11, 16), dow: d.getUTCDay(), hour: d.getUTCHours() }
  },
  addDays(dateStr, n) { const d = new Date(dateStr + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10) },
  // Same day n months later; the 31st becomes the last day of a shorter month
  addMonths(dateStr, n) {
    const [y, m, d] = dateStr.split("-").map(Number), t = new Date(Date.UTC(y, m - 1 + n, 1))
    const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate()
    t.setUTCDate(Math.min(d, last)); return t.toISOString().slice(0, 10)
  },
  // Next due date of a repeating task: "weekly", "monthly", or "N:days|weeks|months" (empty = weekly)
  nextRepeat(dateStr, rule) {
    rule = String(rule || "weekly")
    if (rule === "weekly") return this.addDays(dateStr, 7)
    if (rule === "monthly") return this.addMonths(dateStr, 1)
    const m = rule.match(/^(\d{1,3}):(days|weeks|months)$/)
    if (!m) return this.addDays(dateStr, 7)
    const n = Math.max(1, Math.min(365, parseInt(m[1])))
    return m[2] === "months" ? this.addMonths(dateStr, n) : this.addDays(dateStr, m[2] === "weeks" ? n * 7 : n)
  },
  weekStart(dateStr) { const d = new Date(dateStr + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d.toISOString().slice(0, 10) },
  shortDate(dateStr) {
    const m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
    if (!dateStr) return ""
    return parseInt(dateStr.slice(8, 10), 10) + " " + m[parseInt(dateStr.slice(5, 7), 10) - 1]
  },
  weekLabel(week) { return this.shortDate(week) + " – " + this.shortDate(this.addDays(week, 6)) },

  t(lang, key) { return (TEXT[lang] || TEXT.en)[key] || TEXT.en[key] || key },
  lang(user) { return user && user.getString("lang") === "km" ? "km" : "en" },

  userName(app, id) {
    try { const u = app.findRecordById("users", id); return u.getString("name") || u.getString("username") } catch (e) { return "" }
  },

  // Create an in-app notification; the notifications hook forwards it to Telegram
  notify(app, userId, kind, data) {
    if (!userId) return
    const col = app.findCollectionByNameOrId("notifications")
    const r = new Record(col)
    r.set("user", userId)
    r.set("kind", kind)
    r.set("data", data || {})
    r.set("read", false)
    app.save(r)
  },

  activeUsers(app) { return app.findRecordsByFilter("users", "active = true", "name", 500, 0) },

  // Numbers for a weekly report, always computed on the server
  buildSnap(app, userId, week) {
    const end = this.addDays(week, 6)
    const user = app.findRecordById("users", userId)
    const logs = app.findRecordsByFilter("work_logs", "user = {:u} && day >= {:a} && day <= {:b} && (hours > 0 || cont = true)", "day,at", 2000, 0, { u: userId, a: week, b: end })
    const today = this.ict().date
    const wk = require(`${__hooks}/lib/leave.js`).week(app, user, week)
    const open = app.findRecordsByFilter("tasks", "(assignee = {:u} || helpers ~ {:u}) && status != 'done'", "", 1000, 0, { u: userId })
    return {
      v: 2,
      items: logs.map((l) => ({ title: l.getString("title"), stage: l.getString("stage") ? this.stageName(app, l.getString("stage"), "en") : "", client: l.getString("client"), est: 0, spent: l.getFloat("hours"), doneAt: l.getString("day"), note: l.getString("note"), nokpi: l.getBool("nokpi") || l.getBool("part") || undefined, part: l.getBool("part") || undefined })),
      kpi: wk.kpi, cap: wk.cap, off: wk.off,
      open: open.length, overdue: open.filter((k) => k.getString("due") && k.getString("due") < today).length
    }
  },

  // Monday and Tuesday 09:00: remind people who have not sent last week's report
  reportDue(app) {
    const now = this.ict(), week = this.addDays(now.date, -((now.dow + 6) % 7) - 7)
    this.activeUsers(app).forEach((u) => {
      try {
        if (u.getString("role") === "admin") return
        const sent = app.findRecordsByFilter("reports", "user = {:u} && week = {:w} && status != 'returned'", "", 1, 0, { u: u.id, w: week })
        if (sent.length) return
        // a whole week of leave or holidays: nothing to report
        if (require(`${__hooks}/lib/leave.js`).offDays(app, u.id, week) >= 6) return
        this.notify(app, u.id, "repdue", { week: week })
      } catch (e) { console.log("report reminder for " + u.id + ": " + e) }
    })
  },

  // ---------- Workflow: statuses, task types, positions ----------
  flow(app, typeId) {
    let ids = []
    if (typeId) { try { ids = app.findRecordById("task_types", typeId).getStringSlice("statuses") } catch (e) {} }
    const all = app.findRecordsByFilter("statuses", "id != ''", "sort", 200, 0)
    return all.filter((s) => !ids.length || ids.indexOf(s.id) >= 0)
  },
  // A task's own stages (custom), always ending with the finished status; otherwise its type's stages
  taskFlow(app, task) {
    let ids = null
    try { ids = jsonOf(task, "flow") } catch (e) {}
    if (!Array.isArray(ids) || !ids.length) return this.flow(app, task.getString("type"))
    const all = app.findRecordsByFilter("statuses", "id != ''", "sort", 200, 0)
    const list = all.filter((x) => ids.indexOf(x.id) >= 0 || x.getBool("done"))
    const doneOne = list.filter((x) => x.getBool("done"))
    return list.filter((x) => !x.getBool("done")).concat(doneOne.slice(0, 1))
  },
  userSees(app, user, stageId) {
    if (!user || user.getString("role") === "admin" || user.getString("role") === "manager") return true
    const pids = user.getStringSlice("positions")
    if (!pids.length) return true
    return app.findRecordsByIds("positions", pids).some((p) => p.getStringSlice("statuses").indexOf(stageId) >= 0)
  },
  stageName(app, id, lang) {
    try { const s = app.findRecordById("statuses", id); return (lang === "km" && s.getString("name_km")) || s.getString("name") } catch (e) { return "" }
  },
  nextOf(app, task) {
    const f = this.taskFlow(app, task)
    const i = f.findIndex((s) => s.id === task.getString("stage"))
    return i >= 0 ? (f[i + 1] || null) : (f[0] || null)
  },
  // Keep the simple done/not-done status in step with the workflow status, for KPI, hours and reports
  syncStage(app, r, isNew) {
    const f = this.taskFlow(app, r)
    if (!f.length) return
    const o = isNew ? null : r.original()
    const statusNow = r.getString("status"), statusBefore = o ? o.getString("status") : ""
    const stageChanged = isNew || r.getString("stage") !== o.getString("stage")
    const doneSt = f.find((s) => s.getBool("done"))
    if (!r.getString("stage")) { r.set("stage", f[0].id) }
    else if (!stageChanged && statusNow !== statusBefore) {
      // an older client changed only the simple status
      if (statusNow === "done" && doneSt) { r.set("stage", doneSt.id); return }
      if (statusBefore === "done" && statusNow !== "done") {
        const open = f.filter((s) => !s.getBool("done"))
        const back = open.length ? open[open.length - 1] : f[0]
        r.set("stage", back.id)
        r.set("status", back.id === f[0].id ? "todo" : "doing")
      }
      return
    }
    const cur = f.find((s) => s.id === r.getString("stage"))
    if (!cur) return
    if (cur.getBool("done")) {
      r.set("status", "done")
      if (!r.getString("done_at")) r.set("done_at", this.ict().date)
    } else {
      r.set("status", cur.id === f[0].id ? "todo" : "doing")
      if (o && o.getString("status") === "done") { r.set("done_at", ""); r.set("spent", 0) }
    }
  },
  // Only admins, managers and people whose position covers the new status may move a task there
  checkMove(app, r, auth) {
    if (!auth || auth.collection().name !== "users") return
    const o = r.original()
    let target = ""
    if (r.getString("stage") && r.getString("stage") !== o.getString("stage")) target = r.getString("stage")
    else if (r.getString("status") === "done" && o.getString("status") !== "done") {
      const d = this.taskFlow(app, r).find((s) => s.getBool("done"))
      if (d) target = d.id
    }
    if (target && !this.userSees(app, auth, target)) throw new ForbiddenError("Your position can't move tasks to " + this.stageName(app, target, "en") + ". Use Finish to pass it on, or ask an admin to add this stage to your position (Settings → Positions).")
  },
  // ---------- The published post link ----------
  // "" when the text is not a web address; "https://" is added when it was left out
  cleanLink(v) {
    v = String(v || "").trim()
    if (/^[\w-]+(\.[\w-]+)+([\/?#]\S*)?$/.test(v)) v = "https://" + v
    return v.length <= 500 && /^https?:\/\/[^\s\/?#]+\.[^\s]+$/i.test(v) ? v : ""
  },
  // the web addresses that belong to each platform (src/postlink.js has the same list)
  PF_HOSTS: { facebook: ["facebook.com", "fb.com", "fb.watch", "fb.me"], instagram: ["instagram.com", "instagr.am"], tiktok: ["tiktok.com"], telegram: ["t.me", "telegram.me"] },
  pfLink(p, v) {
    const link = this.cleanLink(v)
    if (!link) return ""
    const host = link.replace(/^https?:\/\//i, "").split(/[\/?#]/)[0].toLowerCase().replace(/:\d+$/, "")
    return host.indexOf("@") < 0 && (this.PF_HOSTS[p] || []).some((h) => host === h || host.endsWith("." + h)) ? link : ""
  },
  isPostType(app, task) { try { return !!task.getString("type") && app.findRecordById("task_types", task.getString("type")).getBool("posts") } catch (e) { return false } },
  // one link per platform as sent by the app; a wrong one is refused
  cleanLinks(links, lang) {
    const out = {}
    Object.keys(this.PF_HOSTS).forEach((p) => {
      const v = String((links || {})[p] || "").trim()
      if (!v) return
      out[p] = this.pfLink(p, v)
      if (!out[p]) throw new BadRequestError(fill(this.t(lang, "linkPfBad"), { p: this.PLATFORM[p] }))
    })
    return out
  },
  // the old single link follows the first platform's, so everything that reads post_link keeps working
  firstLink(task) {
    const links = jsonOf(task, "post_links") || {}
    const p = task.getStringSlice("platforms").find((x) => links[x])
    return p ? links[p] : ""
  },
  // why the task can't leave a stage that needs the post link ("" when it can)
  linkGate(app, task, stage, lang) {
    if (task.getString("no_post")) return ""
    const s = (lang === "km" && stage.getString("name_km")) || stage.getString("name")
    if (!this.isPostType(app, task)) return this.cleanLink(task.getString("post_link")) ? "" : fill(this.t(lang, "linkNeeded"), { s: s })
    const pfs = task.getStringSlice("platforms"), links = jsonOf(task, "post_links") || {}
    if (!pfs.length) return fill(this.t(lang, "pfNeeded"), { s: s })
    const missing = pfs.filter((p) => !this.pfLink(p, links[p] || task.getString("post_link")))
    return missing.length ? fill(this.t(lang, "linkPfNeeded"), { s: s, p: missing.map((p) => this.PLATFORM[p] || p).join(", ") }) : ""
  },
  // A stage marked "needs the post link" can't be passed, by finishing or by any forward move, until the link is there
  checkLink(app, r, auth) {
    const o = r.original(), lang = this.lang(auth), raw = r.getString("post_link")
    if (r.getString("no_post") !== o.getString("no_post") && ["admin", "manager"].indexOf(auth.getString("role")) < 0) throw new ForbiddenError(this.t(lang, "noPostMgr"))
    // an empty JSON field reads as "null" or "", so compare what it holds
    const linksOf = (x) => { const v = jsonOf(x, "post_links") || {}; return JSON.stringify(Object.keys(this.PF_HOSTS).map((p) => v[p] || "")) }
    if (linksOf(r) !== linksOf(o)) {
      r.set("post_links", this.cleanLinks(jsonOf(r, "post_links"), lang))
      r.set("post_link", this.firstLink(r))
    } else if (raw && raw !== o.getString("post_link")) {
      const link = this.cleanLink(raw)
      if (!link) throw new BadRequestError(this.t(lang, "linkBad"))
      r.set("post_link", link)
    }
    const flow = this.taskFlow(app, r), ci = flow.findIndex((s) => s.id === o.getString("stage"))
    let ti = flow.findIndex((s) => s.id === r.getString("stage"))
    if (r.getString("status") === "done" && o.getString("status") !== "done") ti = flow.findIndex((s) => s.getBool("done"))
    if (ci < 0 || ti <= ci) return
    const gate = flow.slice(ci, ti).find((s) => s.getBool("needs_link"))
    const why = gate ? this.linkGate(app, r, gate, lang) : ""
    if (why) throw new BadRequestError(why)
  },
  nextButton(app, task, lang) {
    if (task.getString("status") === "done") return null
    const nx = this.nextOf(app, task)
    if (!nx) return null
    const cur = this.taskFlow(app, task).find((s) => s.id === task.getString("stage"))
    const name = cur ? ((lang === "km" && cur.getString("name_km")) || cur.getString("name")) : ((lang === "km" && nx.getString("name_km")) || nx.getString("name"))
    return [{ text: fill(this.t(lang, cur ? "finish" : "next"), { s: name }), callback_data: "n:" + task.id }]
  },

  // ---------- Stage work: finishing a stage logs the work and hands the task to the next person ----------
  // How hours are asked when a stage is finished: "required", "optional" or "none" (record who did it)
  hoursMode(app, stage, flow) {
    const v = stage.getString("hours")
    if (v) return v
    if (stage.getBool("done")) return "none"
    return flow.length && flow[0].id === stage.id ? "none" : "required"
  },
  planOf(task) { return jsonOf(task, "plan") || {} },

  // ---------- Shared descriptions ----------
  // Keep only safe formatting (same list as the app's editor); drop scripts, styles, images and every attribute except a safe link
  cleanHTML(html) {
    html = String(html || "").substring(0, 200000)
    html = html.replace(/<!--[\s\S]*?-->/g, "")
    html = html.replace(/<(script|style|iframe|object|embed|svg|math|template|form|textarea|select|button|noscript|title|head)\b[\s\S]*?<\/\1\s*>/gi, "")
    const keep = { p: 1, br: 1, b: 1, strong: 1, i: 1, em: 1, u: 1, s: 1, strike: 1, ul: 1, ol: 1, li: 1, h3: 1, h4: 1, blockquote: 1, a: 1, div: 1, code: 1, table: 1, thead: 1, tbody: 1, tr: 1, th: 1, td: 1 }
    const attr = (s, name) => { const m = new RegExp("\\b" + name + "\\s*=\\s*(\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i").exec(s); return m ? (m[2] != null ? m[2] : m[3] != null ? m[3] : m[4]) : "" }
    html = html.replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b[^>]*>/g, (tag, name) => {
      name = name.toLowerCase()
      if (!keep[name]) return ""
      const close = tag.charAt(1) === "/"
      if (close) return name === "br" ? "" : "</" + name + ">"
      if (name === "a") {
        let href = attr(tag, "href").replace(/&amp;/g, "&").trim()
        if (!/^(https?:|mailto:)/i.test(href)) return "<a>"
        href = href.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        return '<a href="' + href + '" target="_blank" rel="noopener noreferrer">'
      }
      return "<" + name + ">"
    })
    // any "<" or ">" left over is text
    html = html.replace(/<(?!\/?(p|br|b|strong|i|em|u|s|strike|ul|ol|li|h3|h4|blockquote|a|div|code|table|thead|tbody|tr|th|td)\b)/gi, "&lt;")
    return html.trim()
  },
  isMgrRole(user) { const r = user ? user.getString("role") : ""; return r === "admin" || r === "manager" || r === "assistant" },
  // Full access to the task (the same people who can open it in the app)
  taskFull(app, user, task) {
    if (!user) return false
    if (this.isMgrRole(user)) return true
    const id = user.id
    if (task.getString("assignee") === id || task.getString("creator") === id || task.getStringSlice("helpers").indexOf(id) >= 0) return true
    if (String(task.getString("plan")).indexOf(id) >= 0) return true
    if (user.getString("role") === "supervisor") { try { return app.findRecordById("users", task.getString("assignee")).getStringSlice("supervisors").indexOf(id) >= 0 } catch (e) {} }
    return false
  },
  // Attachments a shared description shows (photos, videos, files and links, as the task allows)
  docAtts(app, task) {
    const out = []
    app.findRecordsByFilter("attachments", "task = {:t}", "created", 200, 0, { t: task.id }).forEach((a) => {
      const kind = a.getString("kind")
      if (kind === "link") {
        if (task.getBool("share_nolinks")) return
        const u = a.getString("url"); if (!/^https?:\/\//i.test(u)) return
        out.push({ id: a.id, kind: kind, url: u, name: a.getString("preview_title") || a.getString("name") || u, site: a.getString("preview_site"), img: a.getString("preview_image") ? "stored" : (/^https:\/\//i.test(a.getString("preview_url")) ? a.getString("preview_url") : "") })
      } else {
        if (task.getBool("share_nofiles") || !a.getString("file")) return
        out.push({ id: a.id, kind: kind, name: a.getString("name") || a.getString("file"), size: a.getFloat("size") })
      }
    })
    return out
  },
  canShareDoc(user, task) { return !!user && (this.isMgrRole(user) || task.getString("creator") === user.id) },
  shareExpired(task) { const d = task.getString("share_exp"); return !!d && d < this.ict().date },
  // What this visitor may do with a shared description: "edit", "view" or "" (nothing)
  docMode(app, user, task) {
    if (this.taskFull(app, user, task)) return "edit"
    if (this.shareExpired(task)) return ""
    if (user && task.getString("share_team")) return task.getString("share_team")
    return task.getString("share_public") || ""
  },
  docTask(app, token) {
    token = String(token || "")
    if (!/^[A-Za-z0-9]{20,64}$/.test(token)) return null
    const r = app.findRecordsByFilter("tasks", "share_token = {:t}", "", 1, 0, { t: token })
    return r.length ? r[0] : null
  },
  newToken() { const a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789"; let s = ""; for (let i = 0; i < 32; i++) s += a.charAt(Math.floor(Math.random() * a.length)); return s },
  // Save a version of the description; the first time, the earlier text is kept too. Only the last 20 stay.
  addVersion(app, task, before, by) {
    const col = app.findCollectionByNameOrId("doc_versions")
    const have = app.findRecordsByFilter("doc_versions", "task = {:t}", "-created", 100, 0, { t: task.id })
    const mk = (body, u, name, via, at) => { const v = new Record(col); v.set("task", task.id); v.set("body", body); if (u) v.set("by_user", u); v.set("by_name", String(name || "").substring(0, 80)); v.set("via", via); v.set("at", at); app.save(v) }
    if (!have.length && before) mk(before, "", "", "earlier", "")
    mk(task.getString("body"), by.user || "", by.name || (by.user ? this.userName(app, by.user) : ""), by.via || "app", this.ict().stamp)
    app.findRecordsByFilter("doc_versions", "task = {:t}", "-created", 200, 20, { t: task.id }).forEach((v) => { try { app.delete(v) } catch (e) {} })
  },
  // How far back a finish or log may be dated: staff 7 days, managers 60
  backDays(user) { const r = user ? user.getString("role") : "admin"; return (r === "admin" || r === "manager" || r === "assistant") ? 60 : 7 },
  // The day work is logged on: the day asked for (checked), else the shoot date of a scheduled stage that has passed, else today
  workDay(app, user, task, stage, asked) {
    const today = this.ict().date, min = this.addDays(today, -this.backDays(user)), lang = this.lang(user)
    const ok = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= today && d >= min
    if (asked) { asked = String(asked); if (!ok(asked)) throw new BadRequestError(fill(this.t(lang, "badDay"), { n: this.backDays(user) })); return asked }
    try {
      if (stage && stage.getBool("scheduled")) { const s = this.schedOf(task)[stage.id]; const d = s && String(s.at || "").slice(0, 10); if (d && ok(d)) return d }
    } catch (e) {}
    return today
  },
  // daily saves of a stage that no Finish has closed yet
  openParts(app, taskId, stageId) {
    const done = app.findRecordsByFilter("work_logs", "task_id = {:t} && stage = {:s} && part = false", "-created", 1, 0, { t: taskId, s: stageId })
    const since = done.length ? done[0].getString("created") : ""
    return app.findRecordsByFilter("work_logs", "task_id = {:t} && stage = {:s} && part = true && created > {:c}", "created", 500, 0, { t: taskId, s: stageId, c: since })
  },
  // Save today's work: one log per person and day; saving again the same day replaces it. The task doesn't move.
  dayLog(app, actor, task, opts) {
    const lang = this.lang(actor), flow = this.taskFlow(app, task)
    const cur = flow.find((s) => s.id === task.getString("stage"))
    if (!cur || cur.getBool("done") || task.getString("status") === "done") throw new BadRequestError(this.t(lang, "lastStep"))
    if ([task.getString("assignee")].concat(task.getStringSlice("helpers")).indexOf(actor.id) < 0) throw new ForbiddenError(this.t(lang, "notYours"))
    if (this.hoursMode(app, cur, flow) === "none") throw new BadRequestError(this.t(lang, "hoursNeeded"))
    const h = Math.round((parseFloat(opts.hours) || 0) * 100) / 100
    if (!(h > 0 && h <= 24)) throw new BadRequestError(this.t(lang, "hoursNeeded"))
    const pct = [25, 50, 75].indexOf(Number(opts.pct)) >= 0 ? Number(opts.pct) : 0
    const now = this.ict(), day = this.workDay(app, actor, task, cur, opts.day || now.date)
    let log = this.openParts(app, task.id, cur.id).find((l) => l.getString("user") === actor.id && l.getString("day") === day)
    if (log) {
      if (!this.isMgrRole(actor) && String(log.getString("at")).slice(0, 10) !== now.date) throw new ForbiddenError("You can only change a log on the day it was made. Ask a manager.")
    } else {
      log = new Record(app.findCollectionByNameOrId("work_logs"))
      const rv = jsonOf(task, "rev")
      if (rv && rv.open && rv.n) { log.set("rev", rv.n); if (rv.reason === "ours" && cur.id !== rv.from) log.set("nokpi", true) }
      log.set("part", true); log.set("task", task.id); log.set("task_id", task.id); log.set("stage", cur.id)
      log.set("user", actor.id); log.set("by", actor.id); log.set("day", day); log.set("at", now.stamp)
    }
    log.set("hours", h); log.set("pct", pct); log.set("note", String(opts.note || "").substring(0, 300))
    log.set("title", task.getString("title").substring(0, 200)); log.set("client", task.getString("client")); log.set("type", task.getString("type"))
    app.save(log)
    const tm = jsonOf(task, "timer")
    if (tm && tm.u === actor.id && tm.s === cur.id) { task.set("timer", null); app.save(task) }
    return { id: log.id, hours: h, day: day }
  },
  // actor: the user clicking Finish. opts: { hours, note, to }
  // The people a plan entry names: a team stage stores a list, a one-person stage one id
  planPeople(v) { return (Array.isArray(v) ? v : (v ? [v] : [])).map(String).filter((x, i, arr) => x && arr.indexOf(x) === i) },
  // actor: the user clicking Finish. opts: { hours, note, to, toList, people: [{ u, h }] }
  // A team stage (several people) is finished by one of them for everyone: one work log per person.
  finishStage(app, actor, task, opts) {
    opts = opts || {}
    const lang = this.lang(actor)
    const flow = this.taskFlow(app, task)
    const cur = flow.find((s) => s.id === task.getString("stage"))
    if (!cur || cur.getBool("done") || task.getString("status") === "done") throw new BadRequestError(this.t(lang, "lastStep"))
    const i = flow.findIndex((s) => s.id === cur.id), nx = flow[i + 1]
    if (!nx) throw new BadRequestError(this.t(lang, "lastStep"))
    const worker = task.getString("assignee"), helpers = task.getStringSlice("helpers"), role = actor.getString("role")
    let allowed = worker === actor.id || helpers.indexOf(actor.id) >= 0 || role === "admin" || role === "manager" || role === "assistant"
    if (!allowed && role === "supervisor") { try { allowed = app.findRecordById("users", worker).getStringSlice("supervisors").indexOf(actor.id) >= 0 } catch (e) {} }
    if (!allowed) throw new ForbiddenError(this.t(lang, "notYours"))
    // equipment taken for this shoot must be checked in first; managers can finish anyway
    if (cur.getBool("scheduled") && !this.isMgrRole(actor)) {
      const g = jsonOf(task, "gear"); if (g && g[cur.id] && g[cur.id].state === "out") throw new BadRequestError(this.t(lang, "gearOut"))
      // must-have shots must be marked Shot or Skipped
      let open = 0
      try { open = app.findRecordsByFilter("shots", "task = {:t} && must = true && status != 'shot' && status != 'skip'", "", 500, 0, { t: task.id }).length } catch (e) {}
      if (open) throw new BadRequestError(fill(this.t(lang, "shotsMust"), { n: open }))
    }
    if (cur.getBool("needs_link") && !task.getString("no_post")) {
      if (this.isPostType(app, task)) {
        if (Array.isArray(opts.platforms)) task.set("platforms", Object.keys(this.PF_HOSTS).filter((p) => opts.platforms.indexOf(p) >= 0))
        if (opts.links) { task.set("post_links", this.cleanLinks(opts.links, lang)); task.set("post_link", this.firstLink(task)) }
      } else if (opts.link) {
        const link = this.cleanLink(opts.link)
        if (!link) throw new BadRequestError(this.t(lang, "linkBad"))
        task.set("post_link", link)
      }
      const why = this.linkGate(app, task, cur, lang)
      if (why) throw new BadRequestError(why)
    }
    const mode = this.hoursMode(app, cur, flow)
    const clean = (h) => { h = Math.round((parseFloat(h) || 0) * 100) / 100; return mode === "none" ? 0 : h }
    // who gets a log: the list sent by the app, or everyone on the stage with the same hours (Telegram, extension)
    let people = Array.isArray(opts.people) && opts.people.length
      ? opts.people.map((x) => ({ u: String(x && x.u || ""), h: clean(x && x.h) })).filter((x, k, arr) => x.u && arr.findIndex((y) => y.u === x.u) === k)
      : this.planPeople([worker].concat(helpers)).map((u) => ({ u: u, h: clean(opts.hours) }))
    if (!people.length) throw new BadRequestError(this.t(lang, "hoursNeeded"))
    const saved = {}
    this.openParts(app, task.id, cur.id).forEach((l) => { saved[l.getString("user")] = true })
    people.forEach((x) => {
      // a client approving through the link logs 0 hours; the person can add their hours to the log afterwards
      if (x.h < 0 || x.h > 24 || (mode === "required" && !(x.h > 0) && !opts.client && !saved[x.u])) throw new BadRequestError(this.t(lang, "hoursNeeded"))
      try { app.findRecordById("users", x.u) } catch (e) { throw new BadRequestError(this.t(lang, "hoursNeeded")) }
    })
    const plan = this.planOf(task)
    let next = []
    if (!nx.getBool("done")) {
      next = this.planPeople(nx.getBool("team") ? (opts.toList || opts.to || plan[nx.id]) : (opts.to || this.planPeople(plan[nx.id])[0]))
      if (!nx.getBool("team")) next = next.slice(0, 1)
      if (!next.length) throw new BadRequestError(this.t(lang, "nextNeeded"))
      next.forEach((u) => { try { if (!app.findRecordById("users", u).getBool("active")) throw new Error("inactive") } catch (e) { throw new BadRequestError(this.t(lang, "nextNeeded")) } })
    }
    const now = this.ict()
    const day = this.workDay(app, actor, task, cur, opts.day)
    // time in this stage: since the previous finish on this task, or since the task was created
    let since = String(task.getString("created") || "")
    try {
      const prev = app.findRecordsByFilter("work_logs", "task_id = {:t} && part = false", "-created", 1, 0, { t: task.id })
      if (prev.length) since = prev[0].getString("created")
    } catch (e) {}
    let waitH = 0
    try { const ms = Date.now() - new Date(since.replace(" ", "T")).getTime(); if (ms > 0) waitH = Math.round(ms / 36000) / 100 } catch (e) {}
    // a revision round is open: its logs carry the round; rework for our own mistake counts hours but not KPI
    const rv = jsonOf(task, "rev")
    const inRev = !!(rv && rv.open && rv.n)
    const logs = people.map((x) => {
      const log = new Record(app.findCollectionByNameOrId("work_logs"))
      if (inRev) { log.set("rev", rv.n); if (rv.reason === "ours" && cur.id !== rv.from) log.set("nokpi", true) }
      log.set("task", task.id); log.set("task_id", task.id); log.set("stage", cur.id)
      log.set("user", x.u); log.set("by", actor.id)
      if (saved[x.u]) log.set("cont", true)
      log.set("hours", x.h); log.set("note", String(opts.note || "").substring(0, 300))
      log.set("day", day); log.set("at", now.stamp); log.set("wait_h", waitH)
      log.set("title", task.getString("title").substring(0, 200)); log.set("client", task.getString("client")); log.set("type", task.getString("type"))
      app.save(log)
      return log
    })
    task.set("stage", nx.id)
    task.set("timer", null)
    // finishing the review stage the round came from closes the round
    if (inRev && cur.id === rv.from) {
      rv.open = false; task.set("rev", rv)
      try { const r = app.findRecordById("revisions", rv.id); r.set("closed_at", now.stamp); app.saveNoValidate(r) } catch (e) {}
    }
    if (next.length) {
      plan[nx.id] = nx.getBool("team") ? next : next[0]
      task.set("plan", plan); task.set("assignee", next[0]); task.set("helpers", next.slice(1))
    } else task.set("helpers", [])
    if (nx.getBool("done")) {
      let total = 0
      app.findRecordsByFilter("work_logs", "task_id = {:t}", "", 500, 0, { t: task.id }).forEach((l) => { total += l.getFloat("hours") })
      task.set("spent", Math.round(total * 100) / 100)
      task.set("done_at", day)
    }
    app.save(task)
    // the rest of the next team hears it is their turn (the first person is told by the assignee hook)
    next.slice(1).forEach((u) => { try { this.notify(app, u, "turn", { by: actor.id, task: task.id, prev: cur.id }) } catch (e) {} })
    // people whose hours someone else logged hear what was logged for them
    people.forEach((x) => { if (x.u !== actor.id) { try { this.notify(app, x.u, "teamlog", { by: actor.id, task: task.id, stage: cur.id, h: x.h }) } catch (e) {} } })
    const mine = people.find((x) => x.u === actor.id) || people[0]
    return { log: logs[0].id, logs: logs.length, stage: nx.id, stageName: (lang === "km" && nx.getString("name_km")) || nx.getString("name"), done: nx.getBool("done"),
      to: next[0] || "", toList: next, hours: mine.h, total: Math.round(people.reduce((a2, x) => a2 + x.h, 0) * 100) / 100, from: cur.id,
      fromName: (lang === "km" && cur.getString("name_km")) || cur.getString("name") }
  },

  // Hours and finished stages per person for a date range (the leaderboard and KPI tiles); no titles, so it is safe for everyone
  boardStats(app, from, to) {
    const out = {}
    app.findRecordsByFilter("work_logs", "day >= {:a} && day <= {:b} && user != ''", "day", 20000, 0, { a: from, b: to }).forEach((l) => {
      const u = l.getString("user"), x = { d: l.getString("day"), h: l.getFloat("hours"), w: l.getFloat("wait_h") }
      // a daily save adds hours, not a finished stage
      if (l.getBool("nokpi") || l.getBool("part")) x.k = false
      if (l.getBool("cont")) x.c = true
      ;(out[u] = out[u] || []).push(x)
    })
    return out
  },

  // A log for an older client that marked a task done with hours but no stage log (extension, older app)
  legacyLog(app, task, stageId) {
    const n = app.findRecordsByFilter("work_logs", "task_id = {:t}", "", 1, 0, { t: task.id }).length
    if (n || !(task.getFloat("spent") > 0)) return
    const log = new Record(app.findCollectionByNameOrId("work_logs"))
    log.set("task", task.id); log.set("task_id", task.id); log.set("stage", stageId || task.getString("stage"))
    log.set("user", task.getString("assignee")); log.set("by", task.getString("assignee"))
    log.set("hours", task.getFloat("spent")); log.set("day", task.getString("done_at") || this.ict().date); log.set("at", this.ict().stamp)
    log.set("title", task.getString("title").substring(0, 200)); log.set("client", task.getString("client")); log.set("type", task.getString("type"))
    app.save(log)
  },

  // ---------- Scheduled stages (Shooting) and the Telegram group ----------
  getSetting(app, key) { try { return jsonOf(app.findFirstRecordByData("app_settings", "key", key), "value") } catch (e) { return null } },
  setSetting(app, key, value) {
    let r = null
    try { r = app.findFirstRecordByData("app_settings", "key", key) } catch (e) {}
    if (!r) { r = new Record(app.findCollectionByNameOrId("app_settings")); r.set("key", key) }
    r.set("value", value); app.save(r)
  },
  group(app) { const g = this.getSetting(app, "tg_group"); return g && g.chat ? g : null },
  sendGroup(app, text) {
    const g = this.group(app); if (!g || !this.token()) return false
    const r = this.tg("sendMessage", { chat_id: String(g.chat), text: text, parse_mode: "HTML", disable_web_page_preview: true })
    return !!(r && r.ok)
  },
  schedStages(app) { try { return app.findRecordsByFilter("statuses", "scheduled = true", "sort", 50, 0) } catch (e) { return [] } },
  schedOf(task) { const v = jsonOf(task, "sched"); return v && typeof v === "object" ? v : {} },
  // a stage that is not finished yet: the current one or a later one in the task's stages
  stageAhead(app, k, sid) { const f = this.taskFlow(app, k), i = f.findIndex((s) => s.id === sid), c = f.findIndex((s) => s.id === k.getString("stage")); return i >= 0 && (c < 0 || i >= c) },
  stagePeople(k, sid) { return k.getString("stage") === sid ? this.planPeople([k.getString("assignee")].concat(k.getStringSlice("helpers"))) : this.planPeople(this.planOf(k)[sid]) },
  openTasks(app) { return app.findRecordsByFilter("tasks", "status != 'done'", "due", 3000, 0) },
  // shoots between two dates (inclusive): one entry per task and scheduled stage
  shootsBetween(app, a, b) {
    const st = this.schedStages(app); if (!st.length) return []
    const out = []
    this.openTasks(app).forEach((k) => {
      const sc = this.schedOf(k)
      st.forEach((s) => {
        const x = sc[s.id]; if (!x || !x.at) return
        const d = String(x.at).slice(0, 10); if (d < a || d > b || !this.stageAhead(app, k, s.id)) return
        let gear = ""
        try { gear = require(`${__hooks}/lib/gear.js`).text(k, s.id) } catch (e) {}
        out.push({ task: k, stage: s, at: String(x.at), end: String(x.end || ""), place: String(x.place || ""), bring: String(x.bring || ""), gear: gear, people: this.stagePeople(k, s.id) })
      })
    })
    return out.sort((x, y) => x.at.localeCompare(y.at))
  },
  // tasks with a scheduled stage still ahead and no date for it
  unscheduled(app) {
    const st = this.schedStages(app), out = []
    if (!st.length) return out
    this.openTasks(app).forEach((k) => {
      const sc = this.schedOf(k)
      st.forEach((s) => { if (this.stageAhead(app, k, s.id) && !(sc[s.id] && sc[s.id].at)) out.push({ task: k, stage: s, people: this.stagePeople(k, s.id) }) })
    })
    return out
  },
  names(app, ids) { return ids.map((id) => this.userName(app, id)).filter(Boolean).join(", ") },
  shootLine(app, s, lang) {
    const time = s.at.slice(11, 16) + (s.end ? "–" + s.end : "")
    let client = ""
    try { if (s.task.getString("client")) client = app.findRecordById("clients", s.task.getString("client")).getString("name") } catch (e) {}
    return " • " + (time || "—") + " <b>" + esc(s.task.getString("title")) + "</b>" + (client ? " · " + esc(client) : "") + (s.place ? " (" + esc(s.place) + ")" : "") +
      (s.people.length ? " — " + esc(this.names(app, s.people)) : "") + (s.bring ? "\n   🎒 " + esc(s.bring) : "") + (s.gear ? "\n   🧰 " + esc(s.gear) : "")
  },
  dayLabel(d, lang) {
    const dt = new Date(d + "T00:00:00Z")
    const en = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], km = ["អាទិត្យ", "ច័ន្ទ", "អង្គារ", "ពុធ", "ព្រហស្បតិ៍", "សុក្រ", "សៅរ៍"]
    return (lang === "km" ? km : en)[dt.getUTCDay()] + " " + this.shortDate(d)
  },
  // Sunday 18:00: next Monday to Sunday, posted in the team group
  shootWeek(app) {
    const g = this.group(app); if (!g) return false
    const lang = g.lang === "km" ? "km" : "en", today = this.ict().date
    const dow = new Date(today + "T00:00:00Z").getUTCDay(), mon = this.addDays(today, dow === 0 ? 1 : 8 - dow), sun = this.addDays(mon, 6)
    const shoots = this.shootsBetween(app, mon, sun)
    let text = fill(this.t(lang, "shootWeek"), { a: this.shortDate(mon), b: this.shortDate(sun) })
    if (!shoots.length) text += "\n" + this.t(lang, "shootNone")
    let day = ""
    shoots.forEach((s) => { const d = s.at.slice(0, 10); if (d !== day) { day = d; text += "\n\n<b>" + this.dayLabel(d, lang) + "</b>" } text += "\n" + this.shootLine(app, s, lang) })
    const un = this.unscheduled(app)
    if (un.length) text += "\n\n" + this.t(lang, "shootUnsched") + "\n" + un.slice(0, 20).map((u) => " • " + esc(u.task.getString("title")) + (u.people.length ? " (" + esc(this.names(app, u.people)) + ")" : "")).join("\n")
    return this.sendGroup(app, text)
  },
  // 18:00 every day: each person on tomorrow's shoots gets a private reminder
  shootReminders(app) {
    const tomorrow = this.addDays(this.ict().date, 1)
    this.shootsBetween(app, tomorrow, tomorrow).forEach((s) => s.people.forEach((u) => {
      try { this.notify(app, u, "shoot", { task: s.task.id, stage: s.stage.id, at: s.at, end: s.end, place: s.place, bring: s.bring, gear: s.gear, shots: this.shotsText(app, s.task, this.lang(this.userRec(app, u))) }) } catch (e) {}
    }))
  },
  // a shot was added, changed or removed (by someone who is not a manager): the storyboard approval is cleared
  shotChanged(e, content) {
    if (!content || !e.auth || e.auth.collection().name !== "users" || this.isMgrRole(e.auth)) return
    try {
      const task = e.app.findRecordById("tasks", e.record.getString("task"))
      if (!task.getString("sb_ok_at")) return
      task.set("sb_ok_by", ""); task.set("sb_ok_at", ""); e.app.save(task)
    } catch (err) { console.log("storyboard approval reset: " + err) }
  },
  userRec(app, id) { try { return app.findRecordById("users", id) } catch (e) { return null } },
  // the shot list of a task in one line: "12 shots · must-have: 1 Café intro, 3 Pour"
  shotsText(app, task, lang) {
    let list = []
    try { list = app.findRecordsByFilter("shots", "task = {:t}", "sort,created", 500, 0, { t: task.id }) } catch (e) { return "" }
    if (!list.length) return ""
    const must = []
    list.forEach((r, i) => { if (r.getBool("must")) must.push((i + 1) + " " + (r.getString("scene") || r.getString("action")).substring(0, 30)) })
    return fill(this.t(lang, "shotsLine"), { n: list.length }) + (must.length ? " · " + fill(this.t(lang, "shotsMustL"), { a: must.slice(0, 8).join(", ") + (must.length > 8 ? "…" : "") }) : "")
  },
  // a shoot in the next 7 days was added, moved or removed: tell the group
  shootChanged(app, task, before) {
    if (!this.group(app)) return
    const g = this.group(app), lang = g.lang === "km" ? "km" : "en", today = this.ict().date, until = this.addDays(today, 7)
    const now = this.schedOf(task), inWeek = (x) => x && x.at && String(x.at).slice(0, 10) >= today && String(x.at).slice(0, 10) <= until
    this.schedStages(app).forEach((s) => {
      const a = before[s.id] || null, b = now[s.id] || null
      if (JSON.stringify(a) === JSON.stringify(b) || !(inWeek(a) || inWeek(b))) return
      const when = (x) => this.dayLabel(String(x.at).slice(0, 10), lang) + " " + String(x.at).slice(11, 16) + (x.end ? "–" + x.end : "") + (x.place ? " (" + esc(x.place) + ")" : "")
      const people = this.stagePeople(task, s.id), who = people.length ? " — " + esc(this.names(app, people)) : ""
      let text
      if (!a || !a.at) text = fill(this.t(lang, "shootAdded"), { t: esc(task.getString("title")), w: when(b) }) + who
      else if (!b || !b.at) text = fill(this.t(lang, "shootRemoved"), { t: esc(task.getString("title")), w: when(a) })
      else text = fill(this.t(lang, "shootMoved"), { t: esc(task.getString("title")), w: when(b) }) + who
      this.sendGroup(app, text)
    })
  },

  // ---------- Calendar ----------
  isHoliday(app, day) { try { return app.findRecordsByFilter("holidays", "date = {:d}", "", 1, 0, { d: day }).length > 0 } catch (e) { return false } },
  PLATFORM: { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", telegram: "Telegram" },
  // 08:00 every day: the people on a task whose post date is today
  postReminders(app) {
    const today = this.ict().date
    app.findRecordsByFilter("tasks", "post_at ~ {:d} && status != 'done'", "post_at", 300, 0, { d: today + "%" }).forEach((k) => {
      if (k.getString("post_at").slice(0, 10) !== today) return
      const who = this.planPeople([k.getString("assignee")].concat(k.getStringSlice("helpers")))
      who.forEach((u) => { try { this.notify(app, u, "post", { task: k.id, at: k.getString("post_at"), platforms: k.getStringSlice("platforms") }) } catch (e) {} })
    })
  },

  // 08:00: everyone in a meeting planned for today hears about it
  meetingReminders(app) {
    const today = this.ict().date
    app.findRecordsByFilter("meetings", "next_date = {:d}", "", 200, 0, { d: today }).forEach((m) => {
      const ids = m.getStringSlice("attendees").concat([m.getString("created_by")]).filter((v, i, a) => v && a.indexOf(v) === i)
      ids.forEach((id) => { try { this.notify(app, id, "meet", { client: m.getString("client"), meeting: m.id, title: m.getString("title") }) } catch (e) {} })
    })
  },

  // Daily nudge at 17:30, Monday to Saturday
  nudge(app) {
    const today = this.ict().date
    this.activeUsers(app).forEach((u) => {
      try {
        if (!u.getString("tg_chat") || (u.getString("role") === "admin" && !u.getInt("kpi"))) return
        if (require(`${__hooks}/lib/leave.js`).offOn(app, u.id, today) >= 1) return
        const logs = app.findRecordsByFilter("work_logs", "user = {:u} && day = {:d}", "", 200, 0, { u: u.id, d: today })
        const lang = this.lang(u), h = logs.reduce((a, l) => a + l.getFloat("hours"), 0)
        const text = logs.length ? fill(this.t(lang, "nudge"), { h: round2(h), n: logs.length }) + "\n" + this.t(lang, "nudgeOk") : this.t(lang, "nudgeNone")
        const waiting = app.findRecordsByFilter("tasks", "(assignee = {:u} || helpers ~ {:u}) && status != 'done'", "due", 100, 0, { u: u.id }).filter((k) => {
          const flow = this.taskFlow(app, k), cur = flow.find((s) => s.id === k.getString("stage"))
          return cur && this.hoursMode(app, cur, flow) !== "none" && !logs.some((l) => l.getString("task_id") === k.id)
        }).slice(0, 5)
        const more = waiting.length ? "\n" + this.t(lang, "nudgeSave") + "\n" + waiting.map((k) => "• " + esc(k.getString("title"))).join("\n") : ""
        const rows = []
        const open = this.openButton(app, lang); if (open) rows.push(open)
        this.send(u, text + more, rows)
      } catch (e) { console.log("nudge failed for " + u.id + ": " + e) }
    })
  },

  // ---------- Telegram ----------
  token() { return $os.getenv("TELEGRAM_BOT_TOKEN") || "" },
  hookSecret() { const tok = this.token(); return tok ? $security.sha256("preahchan-webhook:" + tok).substring(0, 40) : "" },
  appURL(app) { return String(app.settings().meta.appURL || "").replace(/\/+$/, "") },

  tg(method, payload) {
    const tok = this.token()
    if (!tok) return null
    try {
      const res = $http.send({
        url: "https://api.telegram.org/bot" + tok + "/" + method,
        method: "POST",
        body: JSON.stringify(payload || {}),
        headers: { "content-type": "application/json" },
        timeout: 20
      })
      if (res.statusCode !== 200) console.log("telegram " + method + " failed: " + res.statusCode + " " + res.raw)
      return res.json
    } catch (e) {
      console.log("telegram " + method + " error: " + e)
      return null
    }
  },

  send(user, text, buttons) {
    const chat = user.getString("tg_chat")
    if (!chat || !this.token()) return
    const p = { chat_id: chat, text: text, parse_mode: "HTML", disable_web_page_preview: true }
    if (buttons && buttons.length) p.reply_markup = { inline_keyboard: buttons }
    this.tg("sendMessage", p)
  },

  openButton(app, lang) {
    const url = this.appURL(app)
    return url.indexOf("https://") === 0 ? [{ text: this.t(lang, "open"), url: url }] : null
  },

  // Turn an in-app notification into a Telegram message
  forward(app, notif) {
    const data = jsonOf(notif, "data") || {}
    if (data.quiet) return
    let user
    try { user = app.findRecordById("users", notif.getString("user")) } catch (e) { return }
    if (!user.getString("tg_chat") || !user.getBool("active")) return
    const lang = this.lang(user), kind = notif.getString("kind")
    const by = data.by ? esc(this.userName(app, data.by)) : ""
    const rows = []
    let text = ""
    const task = () => { try { return data.task ? app.findRecordById("tasks", data.task) : null } catch (e) { return null } }
    if (kind === "assigned") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "assigned"), { by: by, title: esc(k.getString("title")), due: this.shortDate(k.getString("due")), est: round2(k.getFloat("est")) })
      const nb = this.nextButton(app, k, lang); if (nb) rows.push(nb)
    } else if (kind === "comment") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "comment"), { by: by, title: esc(k.getString("title")), text: esc(data.text || "") })
    } else if (kind === "file") {
      text = fill(this.t(lang, "file"), { by: by, name: esc(data.name) })
    } else if (kind === "note" || kind === "noteRemind") {
      let title = data.title || ""
      try { title = app.findRecordById("notes", data.note).getString("title") || title } catch (e) {}
      text = fill(this.t(lang, kind), { by: by, title: esc(title) })
    } else if (kind === "rep" || kind === "repok" || kind === "repback") {
      let r
      try { r = app.findRecordById("reports", data.rep) } catch (e) { return }
      const snap = jsonOf(r, "snap") || {}
      const items = (snap && snap.items) || []
      const hours = items.reduce((a, x) => a + (x.spent || 0), 0)
      text = fill(this.t(lang, kind), { by: by, week: this.weekLabel(r.getString("week")), n: items.filter((x) => !x.nokpi).length, h: round2(hours), comment: esc(r.getString("comment")) })
      if (kind === "rep" && r.getString("status") === "pending") rows.push([{ text: this.t(lang, "approve"), callback_data: "ra:" + r.id }])
    } else if (kind === "docedit") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "docedit"), { name: esc(data.name || ""), title: esc(k.getString("title")) })
    } else if (kind === "auto") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "auto"), { rule: esc(data.rule || "⚙️"), title: esc(data.text || k.getString("title")) })
      const nb = this.nextButton(app, k, lang); if (nb) rows.push(nb)
    } else if (kind === "ap") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "ap_" + (data.ev || "view")), { name: esc(data.name || ""), title: esc(k.getString("title")), comment: esc(data.comment || ""), fail: data.failed ? this.t(lang, "ap_fail") : "" })
      const nb = this.nextButton(app, k, lang); if (nb) rows.push(nb)
    } else if (kind === "rev") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "rev"), { n: data.n || "", title: esc(k.getString("title")), s: esc(this.stageName(app, k.getString("stage"), lang)), due: this.shortDate(k.getString("due")), note: esc(data.note || "") })
      const nb = this.nextButton(app, k, lang); if (nb) rows.push(nb)
    } else if (kind === "revover") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "revover"), { n: data.n || "", lim: data.lim || "", client: esc(data.client || ""), title: esc(k.getString("title")) })
      const open = this.openButton(app, lang); if (open) rows.push(open)
    } else if (kind === "gearreq" || kind === "gearok" || kind === "gearno") {
      text = fill(this.t(lang, kind === "gearreq" && data.more ? "gearreqmore" : kind), { by: by, name: esc(data.name || ""), qty: data.qty || "", from: data.from || 0, note: data.note ? (kind === "gearno" ? ": " : " · ") + esc(data.note) : "" })
      const open = this.openButton(app, lang); if (open) rows.push(open)
    } else if (kind === "prop") {
      text = fill(this.t(lang, "prop_" + (data.ev || "view")), { client: esc(data.client || ""), name: esc(data.name || ""), n: data.n || "", msg: esc(data.msg || ""), day: data.day || "", pkg: data.pkg ? " · " + esc(data.pkg) : "" })
      const open = this.openButton(app, lang); if (open) rows.push(open)
    } else if (kind === "hbook") {
      text = fill(this.t(lang, "hbook"), { by: by, title: esc(data.title || "") })
    } else if (kind === "backupdue") {
      text = this.t(lang, "backupdue")
    } else if (kind === "sbask" || kind === "sbok" || kind === "cpask" || kind === "cpok") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, kind), { by: by, title: esc(k.getString("title")) })
    } else if (kind === "gearmiss" || kind === "gearback" || kind === "gearlate") {
      const k = task(); if (!k) return
      let day = ""
      try { day = this.shortDate(String((this.schedOf(k)[data.stage] || {}).at || "").slice(0, 10)) } catch (e) {}
      text = fill(this.t(lang, kind), { by: by, title: esc(k.getString("title")), items: esc(data.items || ""), day: day })
    } else if (kind === "leavereq" || kind === "leaveok" || kind === "leaveno" || kind === "leaveoff") {
      const who = data.who && data.who !== data.by && data.who !== user.id ? esc(this.userName(app, data.who)) + ", " : ""
      const when = who + this.shortDate(data.start) + (data.end && data.end !== data.start ? " – " + this.shortDate(data.end) : "") + (data.half ? " (½)" : "")
      text = fill(this.t(lang, kind), { by: by, when: when, comment: kind === "leaveno" && data.comment ? ": " + esc(data.comment) : "" })
    } else if (kind === "repdue") {
      text = fill(this.t(lang, "repdue"), { week: this.weekLabel(data.week || "") })
    } else if (kind === "meet") {
      let client = ""
      try { client = app.findRecordById("clients", data.client).getString("name") } catch (e) {}
      text = fill(this.t(lang, "meet"), { client: esc(client), title: esc(data.title || "") })
    } else if (kind === "shoot") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "shootTomorrow"), { time: String(data.at || "").slice(11, 16) + (data.end ? "–" + data.end : ""), title: esc(k.getString("title")), place: data.place ? " (" + esc(data.place) + ")" : "", bring: (data.bring ? "\n🎒 " + esc(data.bring) : "") + (data.gear ? "\n🧰 " + esc(data.gear) : "") + (data.shots ? "\n🎞 " + esc(data.shots) : "") })
    } else if (kind === "post") {
      const k = task(); if (!k) return
      const pf = (data.platforms || []).map((p) => this.PLATFORM[p] || p).join(" + ")
      text = fill(this.t(lang, "postToday"), { title: esc(k.getString("title")), time: String(data.at || "").slice(11, 16), pf: esc(pf || "—") })
      const nb = this.nextButton(app, k, lang); if (nb) rows.push(nb)
    } else if (kind === "teamlog") {
      const k = task(); const title = k ? k.getString("title") : ""
      text = fill(this.t(lang, "teamlog"), { by: by, s: esc(this.stageName(app, data.stage, lang)), title: esc(title), h: round2(data.h || 0) })
    } else if (kind === "turn") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, "turn"), { by: by, prev: esc(this.stageName(app, data.prev, lang)), title: esc(k.getString("title")), s: esc(this.stageName(app, k.getString("stage"), lang)), due: this.shortDate(k.getString("due")) })
      const nb = this.nextButton(app, k, lang); if (nb) rows.push(nb)
    } else if (kind === "delreq" || kind === "delok" || kind === "delno") {
      const k = task()
      const title = k ? k.getString("title") : (data.title || "")
      const reason = kind === "delreq" && data.reason ? fill(this.t(lang, "reasonL"), { r: esc(data.reason) }) : ""
      text = fill(this.t(lang, kind), { by: by, title: esc(title), reason: reason })
      if (kind === "delreq" && k && k.getString("del_by")) rows.push([{ text: this.t(lang, "btnDel"), callback_data: "dx:" + k.id }, { text: this.t(lang, "btnKeep"), callback_data: "dk:" + k.id }])
    } else if (kind === "duereq" || kind === "duechanged" || kind === "dueset" || kind === "dueok" || kind === "dueno") {
      const k = task(); if (!k) return
      const days = Math.round((new Date(data.to + "T00:00:00Z") - new Date(data.from + "T00:00:00Z")) / 86400000)
      text = fill(this.t(lang, kind), { by: by, title: esc(k.getString("title")), from: this.shortDate(data.from), to: this.shortDate(data.to), n: days, why: esc(this.t(lang, "dr_" + data.reason) + (data.note ? " · " + data.note : "")) })
      const req = jsonOf(k, "due_req")
      if (kind === "duereq" && req && req.id === data.req) rows.push([{ text: this.t(lang, "btnDueOk"), callback_data: "dy:" + k.id + ":" + req.id }, { text: this.t(lang, "btnDueNo"), callback_data: "dn:" + k.id + ":" + req.id }])
    } else if (kind === "overdue" || kind === "dueTom") {
      const k = task(); if (!k) return
      text = fill(this.t(lang, kind), { title: esc(k.getString("title")) })
      const nb = this.nextButton(app, k, lang); if (nb) rows.push(nb)
    } else {
      return
    }
    const open = this.openButton(app, lang)
    if (open) rows.push(open)
    this.send(user, text, rows)
  },

  setupWebhook(app) {
    const tok = this.token()
    if (!tok) { console.log("Telegram: TELEGRAM_BOT_TOKEN is not set, bot is off"); return }
    const url = this.appURL(app)
    if (url.indexOf("https://") !== 0) { console.log("Telegram: Application URL must start with https:// for the bot, skipping webhook"); return }
    const res = this.tg("setWebhook", { url: url + "/api/pc/tg/hook/" + this.hookSecret(), allowed_updates: ["message", "callback_query"], drop_pending_updates: false })
    console.log("Telegram webhook: " + JSON.stringify(res))
    this.tg("setMyCommands", { commands: [{ command: "today", description: "My tasks for today" }, { command: "kpi", description: "My week so far" }] })
  },

  todayText(app, user) {
    const lang = this.lang(user), today = this.ict().date
    const list = app.findRecordsByFilter("tasks", "(assignee = {:u} || helpers.id ?= {:u}) && status != 'done' && due <= {:d}", "due", 30, 0, { u: user.id, d: today })
    let text = fill(this.t(lang, "morning"), { name: esc(user.getString("name") || user.getString("username")) }) + "\n"
    try {
      const mine = this.shootsBetween(app, today, today).filter((x) => x.people.indexOf(user.id) >= 0)
      if (mine.length) text += "\n" + this.t(lang, "shootToday") + "\n" + mine.map((x) => this.shootLine(app, x, lang)).join("\n") + "\n"
    } catch (e) {}
    if (!list.length) text += this.t(lang, "nothing")
    list.forEach((k) => { text += "\n• " + esc(k.getString("title")) + (k.getString("due") < today ? " " + this.t(lang, "overdueTag") : "") })
    const rows = list.slice(0, 6).map((k) => [{ text: "→ " + k.getString("title").substring(0, 40), callback_data: "n:" + k.id }])
    return { text: text, rows: rows }
  },

  kpiText(app, user) {
    const lang = this.lang(user), today = this.ict().date, ws = this.weekStart(today), we = this.addDays(ws, 6)
    const done = app.findRecordsByFilter("work_logs", "user = {:u} && day >= {:a} && day <= {:b} && hours > 0", "", 2000, 0, { u: user.id, a: ws, b: we })
    const h = done.reduce((a, k) => a + k.getFloat("hours"), 0)
    const w = require(`${__hooks}/lib/leave.js`).week(app, user, ws)
    return fill(this.t(lang, "kpi"), { n: app.findRecordsByFilter("work_logs", "user = {:u} && day >= {:a} && day <= {:b} && part = false && (hours > 0 || cont = true)", "", 2000, 0, { u: user.id, a: ws, b: we }).length, kpi: w.kpi, h: round2(h), cap: w.cap })
  },

  // A day the morning job sends on: not Sunday, not a public holiday
  workMorning(app, day) { return new Date(day + "T00:00:00Z").getUTCDay() !== 0 && !this.isHoliday(app, day) },
  // the nearest such day before (step -1) or after (step 1) a date
  nextMorning(app, day, step) {
    for (let i = 0; i < 30; i++) { day = this.addDays(day, step); if (this.workMorning(app, day)) break }
    return day
  },

  // Morning summary, Monday to Saturday at 08:00 Cambodia time
  morning(app) {
    const now = this.ict(), today = now.date
    // Sundays and holidays have no morning run, so cover every date since the last one and up to the next one
    const last = this.nextMorning(app, today, -1), next = this.nextMorning(app, today, 1), tomorrow = this.addDays(today, 1)
    const users = this.activeUsers(app)
    users.forEach((u) => {
      try {
        // in-app notices: tasks that became overdue since the last morning, and tasks due before the next one
        app.findRecordsByFilter("tasks", "assignee = {:u} && status != 'done' && due >= {:a} && due < {:d}", "due", 100, 0, { u: u.id, a: last, d: today })
          .forEach((k) => this.notify(app, u.id, "overdue", { task: k.id, quiet: true }))
        app.findRecordsByFilter("tasks", "assignee = {:u} && status != 'done' && due > {:d} && due <= {:b}", "due", 100, 0, { u: u.id, d: today, b: next })
          .forEach((k) => this.notify(app, u.id, "dueTom", { task: k.id, due: k.getString("due") === tomorrow ? "" : k.getString("due"), quiet: true }))
        if (!u.getString("tg_chat")) return
        // no morning message on a day off
        if (require(`${__hooks}/lib/leave.js`).offOn(app, u.id, today) >= 1) return
        const lang = this.lang(u)
        const m = this.todayText(app, u)
        let text = m.text
        const role = u.getString("role")
        if (role === "manager" || role === "admin" || role === "supervisor" || role === "assistant") {
          // managers: all late staff work; supervisors: their own team's late work
          const late = role === "supervisor"
            ? app.findRecordsByFilter("tasks", "status != 'done' && due < {:d} && assignee.active = true && assignee.supervisors.id ?= {:me}", "due", 30, 0, { d: today, me: u.id })
            : app.findRecordsByFilter("tasks", "status != 'done' && due < {:d} && assignee.role != 'admin' && assignee.role != 'manager' && assignee.active = true", "due", 30, 0, { d: today })
          if (late.length) {
            text += "\n\n" + this.t(lang, "team")
            late.forEach((k) => { text += "\n• " + esc(this.userName(app, k.getString("assignee"))) + ": " + esc(k.getString("title")) })
          }
        }
        // project leads: progress of their active projects
        try {
          const mine = app.findRecordsByFilter("projects", "lead = {:u} && status = 'active'", "end", 20, 0, { u: u.id })
          if (mine.length) {
            text += "\n\n" + this.t(lang, "projectsH")
            mine.forEach((p) => {
              const ks = app.findRecordsByFilter("tasks", "project = {:p}", "", 2000, 0, { p: p.id })
              const done = ks.filter((k) => k.getString("status") === "done").length
              const late = ks.filter((k) => k.getString("status") !== "done" && k.getString("due") && k.getString("due") < today).length
              text += "\n• " + esc(p.getString("name")) + ": " + (ks.length ? Math.round(done / ks.length * 100) : 0) + "%" + (late ? " · " + fill(this.t(lang, "lateN"), { n: late }) : "")
            })
          }
        } catch (err) {}
        text += "\n\n" + this.kpiText(app, u)
        const rows = m.rows.slice()
        const open = this.openButton(app, lang)
        if (open) rows.push(open)
        this.send(u, text, rows)
      } catch (e) { console.log("morning summary failed for " + u.id + ": " + e) }
    })
  },

  // Finished tasks that nobody has changed for 6 months are removed (with their comments and attachments).
  // Weekly reports keep their own copy of the numbers, so past reports are not affected.
  cleanupDone(app) {
    const cutoff = new Date(Date.now() - 182 * 86400000).toISOString().replace("T", " ")
    let total = 0
    for (let round = 0; round < 20; round++) {
      const old = app.findRecordsByFilter("tasks", "status = 'done' && updated < {:c}", "updated", 200, 0, { c: cutoff })
      if (!old.length) break
      old.forEach((k) => { try { app.delete(k); total++ } catch (e) { console.log("cleanup: could not delete task " + k.id + ": " + e) } })
      if (old.length < 200) break
    }
    if (total) console.log("cleanup: deleted " + total + " finished tasks unchanged since " + cutoff)
    return total
  },

  // ---------- Delete requests ----------
  // Who may delete a task: its creator, admins and managers, and a supervisor of the person doing it
  canDelete(app, user, task) {
    const role = user.getString("role")
    if (role === "admin" || role === "manager" || role === "assistant" || task.getString("creator") === user.id) return true
    if (role !== "supervisor") return false
    try { return app.findRecordById("users", task.getString("assignee")).getStringSlice("supervisors").indexOf(user.id) >= 0 } catch (e) { return false }
  },
  // Who is asked: managers (admins if there are none) and the supervisors of the person doing the task
  delApprovers(app, task, askerId) {
    let ids = app.findRecordsByFilter("users", "active = true && role = 'manager'", "", 100, 0).map((u) => u.id)
    if (!ids.length) ids = app.findRecordsByFilter("users", "active = true && role = 'admin'", "", 100, 0).map((u) => u.id)
    try { app.findRecordById("users", task.getString("assignee")).getStringSlice("supervisors").forEach((id) => ids.push(id)) } catch (e) {}
    return ids.filter((id, i) => id && id !== askerId && ids.indexOf(id) === i)
  },
  // Checks and notices for a task update that sets or clears a delete request (runs inside the request hook)
  delRequestCheck(app, r, auth) {
    const o = r.original(), nb = r.getString("del_by"), ob = o.getString("del_by")
    if (nb === ob) return null
    const me = auth && auth.collection().name === "users" ? auth : null
    if (nb) {
      if (me && nb !== me.id) throw new ForbiddenError("You can only ask to delete a task in your own name.")
      r.set("del_at", this.ict().stamp)
      return () => this.delApprovers(app, r, nb).forEach((id) => this.notify(app, id, "delreq", { by: nb, task: r.id, title: r.getString("title"), reason: r.getString("del_reason").substring(0, 300) }))
    }
    if (me && ob !== me.id && !this.canDelete(app, me, o)) throw new ForbiddenError("Only a manager can decline this delete request.")
    r.set("del_reason", ""); r.set("del_at", "")
    if (me && ob !== me.id) return () => this.notify(app, ob, "delno", { by: me.id, task: r.id, title: r.getString("title") })
    return null
  },

  // ---------- Labour cost ----------
  // Hourly cost = monthly salary / paid hours a month (weekly hours x 52 / 12),
  // using the salary in force on the day the task was finished.
  hourlyRate(app, userId, day) {
    let monthly = 0, cap = 44
    try { cap = app.findRecordById("users", userId).getFloat("cap") || 44 } catch (e) {}
    try {
      const s = app.findRecordsByFilter("salaries", "user = {:u} && from <= {:d}", "-from,-created", 1, 0, { u: userId, d: day })
      if (s.length) monthly = s[0].getFloat("monthly")
    } catch (e) {}
    const rate = monthly > 0 ? monthly / (cap * 52 / 12) : 0
    return { monthly: monthly, rate: Math.round(rate * 10000) / 10000 }
  },
  // One task_costs row per work log: the log's hours at the worker's hourly cost on that day
  syncLogCost(app, log) {
    let row = null
    try { row = app.findFirstRecordByFilter("task_costs", "log = {:l}", { l: log.id }) } catch (e) {}
    const user = log.getString("user"), day = log.getString("day"), hours = log.getFloat("hours")
    if (!user) { if (row) app.delete(row); return }
    const r = this.hourlyRate(app, user, day)
    if (!row) { row = new Record(app.findCollectionByNameOrId("task_costs")); row.set("log", log.id) }
    row.set("task", log.getString("task_id")); row.set("stage", log.getString("stage")); row.set("user", user)
    row.set("client", log.getString("client")); row.set("type", log.getString("type")); row.set("title", log.getString("title"))
    row.set("day", day); row.set("hours", hours); row.set("rate", r.rate); row.set("monthly", r.monthly)
    row.set("cost", Math.round(hours * r.rate * 100) / 100)
    app.save(row)
  },
  removeLogCost(app, logId) {
    try { app.delete(app.findFirstRecordByFilter("task_costs", "log = {:l}", { l: logId })) } catch (e) {}
  },
  // A task deleted by a person: its work logs go too (each log takes its cost row with it)
  removeTaskWork(app, taskId) {
    app.findRecordsByFilter("work_logs", "task_id = {:t}", "", 1000, 0, { t: taskId }).forEach((l) => { try { app.delete(l) } catch (e) {} })
    app.findRecordsByFilter("task_costs", "task = {:t}", "", 1000, 0, { t: taskId }).forEach((c) => { try { app.delete(c) } catch (e) {} })
  },
  // Total hours on a finished task follow its logs
  syncTaskSpent(app, taskId) {
    try {
      const k = app.findRecordById("tasks", taskId)
      if (k.getString("status") !== "done") return
      let total = 0
      app.findRecordsByFilter("work_logs", "task_id = {:t}", "", 500, 0, { t: taskId }).forEach((l) => { total += l.getFloat("hours") })
      k.set("spent", Math.round(total * 100) / 100)
      app.saveNoValidate(k)
    } catch (e) {}
  },

  // ---------- Activity log and recycle bin (kept 30 days) ----------
  // Private notes are not logged (managers must not read them); files themselves cannot come back.
  AUDITED: ["tasks", "clients", "projects", "meetings", "wiki_pages", "comments", "documents", "attachments", "statuses", "task_types",
    "positions", "users", "salaries", "work_logs", "templates", "crews", "reports", "leaves", "invoices"],
  AUDIT_SKIP: ["updated", "created", "timer", "tg_code", "tg_chat", "tg_on", "lastResetSentAt", "lastVerificationSentAt", "due_log", "due_req"],
  // the person behind the current request, set by the request hooks ("" for scheduled jobs)
  setActor(id) { try { $app.store().set("pc_actor", id || "") } catch (e) {} },
  actor() { try { return String($app.store().get("pc_actor") || "") } catch (e) { return "" } },
  // a plain copy of a record's values (no passwords or hidden fields)
  snap(rec) {
    const out = { id: rec.id }
    const fs = rec.collection().fields
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i], n = f.getName(), ty = f.type()
      if (n === "id" || ty === "password" || (f.getHidden && f.getHidden())) continue
      let v
      if (ty === "number") v = rec.getFloat(n)
      else if (ty === "bool") v = rec.getBool(n)
      else if (ty === "json") { try { v = JSON.parse(rec.getString(n) || "null") } catch (e) { v = null } }
      else if (ty === "relation" || ty === "select" || ty === "file") { const sl = rec.getStringSlice(n); v = (f.maxSelect > 1) ? sl : (sl[0] || "") }
      else v = rec.getString(n)
      out[n] = v
    }
    return out
  },
  auditTitle(data) { return String((data.number ? data.number + " " + (data.title || "") : "") || data.title || data.name || data.text || data.label || data.username || data.day || (data.start ? data.start + " – " + data.end : "")).substring(0, 200) },
  audit(app, action, rec, before) {
    const col = rec.collection().name
    if (this.AUDITED.indexOf(col) < 0) return
    const after = this.snap(rec)
    let changed = null, keep = after
    if (action === "update") {
      changed = Object.keys(after).filter((k) => this.AUDIT_SKIP.indexOf(k) < 0 && JSON.stringify(after[k]) !== JSON.stringify(before[k]))
      if (!changed.length) return
      keep = {}; changed.forEach((k) => { keep[k] = before[k] })
      changed = changed.map((k) => ({ f: k, from: before[k], to: after[k] }))
    } else if (action === "delete") keep = before || after
    else keep = null
    const a = new Record(app.findCollectionByNameOrId("audit_log"))
    a.set("col", col); a.set("rec", rec.id); a.set("action", action); a.set("user", this.actor())
    a.set("title", this.auditTitle(action === "delete" ? keep : after)); a.set("before", keep); a.set("changed", changed)
    app.save(a)
  },
  auditCleanup(app) {
    const cutoff = new Date(Date.now() - 30 * 86400000).toISOString().replace("T", " ")
    for (let round = 0; round < 50; round++) {
      const old = app.findRecordsByFilter("audit_log", "created < {:c}", "created", 500, 0, { c: cutoff })
      old.forEach((r) => { try { app.delete(r) } catch (e) {} })
      if (old.length < 500) break
    }
  },
  // Put a deleted record back (same id), or undo a change; also brings back what was deleted along with it
  restore(app, entry, actorId) {
    const age = Date.now() - new Date(String(entry.getString("created")).replace(" ", "T")).getTime()
    if (age > 30 * 86400000) throw new BadRequestError("This is older than 30 days and can no longer be restored.")
    if (entry.getString("restored")) throw new BadRequestError("This was already restored.")
    const col = entry.getString("col"), id = entry.getString("rec"), data = jsonOf(entry, "before") || {}, action = entry.getString("action")
    const c = app.findCollectionByNameOrId(col)
    if (c.type === "auth" && action === "delete") throw new BadRequestError("People can't be restored here. Create the account again in Users.")
    const settable = (f) => { const ty = f.type(); return ty !== "autodate" && ty !== "file" && ty !== "password" && f.getName() !== "id" }
    this.setActor(actorId)
    let rec
    if (action === "delete") {
      let exists = false
      try { app.findRecordById(col, id); exists = true } catch (e) {}
      if (exists) throw new BadRequestError("This item already exists again.")
      rec = new Record(c); rec.set("id", id)
      const fs = c.fields
      for (let i = 0; i < fs.length; i++) { const f = fs[i]; if (settable(f) && data[f.getName()] !== undefined) rec.set(f.getName(), data[f.getName()]) }
    } else if (action === "update") {
      rec = app.findRecordById(col, id)
      const fs = c.fields
      for (let i = 0; i < fs.length; i++) { const f = fs[i]; if (settable(f) && data[f.getName()] !== undefined) rec.set(f.getName(), data[f.getName()]) }
    } else throw new BadRequestError("Only deleted items and changes can be restored.")
    app.save(rec)
    entry.set("restored", this.ict().stamp); app.save(entry)
    let more = 0
    if (action === "delete") {
      // items deleted together with it (comments, attachments, work logs) within a minute
      const t0 = new Date(String(entry.getString("created")).replace(" ", "T")).getTime()
      const near = app.findRecordsByFilter("audit_log", "action = 'delete' && restored = '' && id != {:me}", "created", 500, 0, { me: entry.id })
      near.forEach((e2) => {
        const dt = Math.abs(new Date(String(e2.getString("created")).replace(" ", "T")).getTime() - t0)
        const d2 = jsonOf(e2, "before") || {}
        if (dt > 60000 || !Object.keys(d2).some((k) => k !== "id" && (d2[k] === id || (Array.isArray(d2[k]) && d2[k].indexOf(id) >= 0)))) return
        try { this.restore(app, e2, actorId); more++ } catch (err) { console.log("restore related " + e2.id + ": " + err) }
      })
    }
    return { col: col, id: id, also: more }
  },

  // ---------- Link previews (Open Graph), Pinterest-style cards ----------
  // Refuse addresses on the local network, so a link can't make the server read internal pages
  safeURL(url) {
    let m = String(url || "").match(/^(https?):\/\/([^\/?#:]+)(:\d+)?([\/?#].*)?$/i)
    if (!m) return false
    const host = m[2].toLowerCase()
    if (host === "localhost" || host.indexOf(".") < 0 || /\.(local|lan|internal|home|arpa)$/.test(host)) return false
    if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      const o = host.split(".").map(Number)
      if (o[0] === 10 || o[0] === 127 || o[0] === 0 || (o[0] === 169 && o[1] === 254) || (o[0] === 172 && o[1] >= 16 && o[1] <= 31) || (o[0] === 192 && o[1] === 168) || (o[0] === 100 && o[1] >= 64 && o[1] <= 127)) return false
    }
    if (host.indexOf("[") >= 0 || host.indexOf(":") >= 0) return false
    return true
  },
  absURL(base, u) {
    if (!u) return ""
    u = String(u).trim().replace(/&amp;/g, "&")
    if (/^https?:\/\//i.test(u)) return u
    if (u.indexOf("//") === 0) return "https:" + u
    const m = String(base).match(/^(https?:\/\/[^\/]+)(\/[^?#]*)?/i)
    if (!m) return ""
    if (u.charAt(0) === "/") return m[1] + u
    const dir = (m[2] || "/").replace(/[^\/]*$/, "")
    return m[1] + dir + u
  },
  linkPreview(url) {
    const out = { title: "", image: "", site: "" }
    if (!this.safeURL(url)) return out
    try { out.site = String(url).match(/^https?:\/\/([^\/?#:]+)/i)[1].replace(/^www\./, "") } catch (e) {}
    // YouTube: the thumbnail address is known without fetching the page
    const yt = String(url).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/)
    if (yt) out.image = "https://img.youtube.com/vi/" + yt[1] + "/hqdefault.jpg"
    let html = ""
    try {
      const res = $http.send({ url: url, method: "GET", timeout: 8, headers: {
        "user-agent": "Mozilla/5.0 (compatible; PreahchanTasksLinkPreview/1.0; +https://d.preahchan.com)",
        "accept": "text/html,application/xhtml+xml", "accept-language": "en,km;q=0.8" } })
      if (res.statusCode >= 200 && res.statusCode < 400) {
        try { html = toString(res.body) } catch (e) { html = res.raw || "" }
      }
    } catch (e) { console.log("link preview fetch failed for " + url + ": " + e) }
    if (html) {
      html = html.substring(0, 400000)
      const meta = (keys) => {
        for (let i = 0; i < keys.length; i++) {
          const k = keys[i].replace(/[:]/g, "\\:")
          let m = html.match(new RegExp('<meta[^>]+(?:property|name)=["\']' + k + '["\'][^>]*content=["\']([^"\']+)["\']', "i"))
          if (!m) m = html.match(new RegExp('<meta[^>]+content=["\']([^"\']+)["\'][^>]*(?:property|name)=["\']' + k + '["\']', "i"))
          if (m && m[1]) return m[1]
        }
        return ""
      }
      const decode = (t) => String(t || "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim()
      out.title = decode(meta(["og:title", "twitter:title"]) || ((html.match(/<title[^>]*>([^<]{1,300})<\/title>/i) || [])[1] || "")).substring(0, 300)
      if (!out.image) out.image = this.absURL(url, meta(["og:image:secure_url", "og:image", "og:image:url", "twitter:image", "twitter:image:src"]))
      const site = decode(meta(["og:site_name"]))
      if (site) out.site = site.substring(0, 120)
    }
    if (out.image && !this.safeURL(out.image)) out.image = ""
    return out
  },
  // Save the preview on a link attachment: title, site and a copy of the image
  storePreview(app, att) {
    if (att.getString("kind") !== "link" || !att.getString("url")) return
    const p = this.linkPreview(att.getString("url"))
    if (p.title) att.set("preview_title", p.title)
    if (p.site) att.set("preview_site", p.site)
    if (p.image) {
      att.set("preview_url", p.image)
      try { att.set("preview_image", $filesystem.fileFromURL(p.image, 10)) } catch (e) { console.log("preview image download failed: " + e) }
    }
    try { app.save(att) } catch (e) {
      // the image may be too big or not really an image: keep the title and the remote address
      console.log("saving preview failed, retrying without the image copy: " + e)
      try { att.set("preview_image", null); app.save(att) } catch (e2) { console.log("saving preview failed: " + e2) }
    }
  },

  noteReminders(app) {
    const now = this.ict().stamp
    const due = app.findRecordsByFilter("notes", "remind != '' && remind <= {:n} && reminded = false", "remind", 200, 0, { n: now })
    due.forEach((n) => {
      try {
        n.set("reminded", true)
        app.save(n)
        this.notify(app, n.getString("owner"), "noteRemind", { note: n.id, title: n.getString("title") })
      } catch (e) { console.log("note reminder failed: " + e) }
    })
  },

  // ---------- Incoming Telegram updates ----------
  handleUpdate(app, u) {
    if (u.message && u.message.chat) return this.handleMessage(app, u.message)
    if (u.callback_query) return this.handleCallback(app, u.callback_query)
  },

  // In a group the bot only answers "/group CODE", made in Settings by an admin
  handleGroup(app, msg) {
    const m = String(msg.text || "").trim().match(/^\/group(?:@\w+)?\s+([A-Z0-9]{6})$/i)
    if (!m) return
    const want = this.getSetting(app, "tg_group_code") || {}, chat = String(msg.chat.id)
    const ok = want.code && want.code === m[1].toUpperCase() && Date.now() < (want.until || 0)
    const lang = (this.group(app) || {}).lang || want.lang || "en"
    if (!ok) { this.tg("sendMessage", { chat_id: chat, text: this.t(lang, "groupBad") }); return }
    this.setSetting(app, "tg_group", { chat: chat, title: String(msg.chat.title || ""), lang: want.lang || "en", at: this.ict().stamp })
    this.setSetting(app, "tg_group_code", {})
    this.tg("sendMessage", { chat_id: chat, text: this.t(lang, "groupOk") })
  },

  userByChat(app, chatId) {
    try { return app.findFirstRecordByData("users", "tg_chat", String(chatId)) } catch (e) { return null }
  },

  handleMessage(app, msg) {
    if (msg.chat.type === "group" || msg.chat.type === "supergroup") return this.handleGroup(app, msg)
    const chat = String(msg.chat.id), text = String(msg.text || "").trim()
    const reply = (s) => this.tg("sendMessage", { chat_id: chat, text: s, parse_mode: "HTML" })
    if (text.indexOf("/start") === 0 || /^[A-Z2-9]{8}$/.test(text)) {
      const code = text.replace("/start", "").trim().toUpperCase()
      if (!code) { reply(this.t("en", "unknown") + "\n\n" + this.t("km", "unknown")); return }
      let user = null
      try { user = app.findFirstRecordByData("users", "tg_code", code) } catch (e) {}
      if (!user || !user.getBool("active")) { reply(this.t("en", "badCode") + "\n\n" + this.t("km", "badCode")); return }
      // one Telegram chat per person
      app.findRecordsByFilter("users", "tg_chat = {:c} && id != {:id}", "", 10, 0, { c: chat, id: user.id }).forEach((o) => { o.set("tg_chat", ""); o.set("tg_on", false); app.save(o) })
      user.set("tg_chat", chat); user.set("tg_on", true); user.set("tg_code", "")
      app.save(user)
      reply(fill(this.t(this.lang(user), "linked"), { name: esc(user.getString("name")) }))
      return
    }
    const user = this.userByChat(app, chat)
    if (!user || !user.getBool("active")) { reply(this.t("en", "unknown") + "\n\n" + this.t("km", "unknown")); return }
    if (text.indexOf("/today") === 0) {
      const m = this.todayText(app, user)
      this.send(user, m.text, m.rows)
    } else if (text.indexOf("/kpi") === 0) {
      this.send(user, this.kpiText(app, user))
    } else {
      const m = this.todayText(app, user)
      this.send(user, m.text, m.rows)
    }
  },

  handleCallback(app, cq) {
    const answer = (s) => this.tg("answerCallbackQuery", { callback_query_id: cq.id, text: s || "" })
    const user = this.userByChat(app, cq.from && cq.from.id)
    if (!user || !user.getBool("active")) { answer(this.t("en", "unknown")); return }
    this.setActor(user.id)
    const lang = this.lang(user), data = String(cq.data || ""), parts = data.split(":")
    const msg = cq.message || {}, chat = msg.chat ? msg.chat.id : null, mid = msg.message_id
    const ownTask = (id) => { try { const k = app.findRecordById("tasks", id); return (k.getString("assignee") === user.id || k.getStringSlice("helpers").indexOf(user.id) >= 0) ? k : null } catch (e) { return null } }

    if (parts[0] === "s") {
      const k = ownTask(parts[1]); if (!k) { answer(this.t(lang, "notAllowed")); return }
      if (k.getString("status") === "todo") { k.set("status", "doing"); app.save(k) }
      answer(this.t(lang, "started"))
      return
    }
    const tryFinish = (k, hours) => {
      try {
        const r = this.finishStage(app, user, k, { hours: hours })
        const done = r.hours > 0 ? fill(this.t(lang, "finishedStage"), { s: r.fromName, h: round2(r.hours) }) : fill(this.t(lang, "finishedRec"), { s: r.fromName })
        answer(done)
        if (chat && mid) this.tg("editMessageText", { chat_id: chat, message_id: mid, parse_mode: "HTML", text: esc(k.getString("title")) + "\n" + esc(done) + (r.done ? "" : "\n" + fill(this.t(lang, "movedTo"), { s: esc(r.stageName) })) })
      } catch (err) { answer(String((err && err.message) || err).substring(0, 190)) }
    }
    if (parts[0] === "n" || parts[0] === "d") {
      const k = ownTask(parts[1]); if (!k) { answer(this.t(lang, "notAllowed")); return }
      const flow = this.taskFlow(app, k), cur = flow.find((s) => s.id === k.getString("stage")), nx = this.nextOf(app, k)
      if (!cur || !nx || k.getString("status") === "done") { answer(this.t(lang, "lastStep")); return }
      if (!nx.getBool("done") && !this.planPeople(this.planOf(k)[nx.id]).length) {
        answer(this.t(lang, "pickInApp"))
        const open = this.openButton(app, lang)
        this.tg("sendMessage", { chat_id: chat, parse_mode: "HTML", text: esc(k.getString("title")) + "\n" + this.t(lang, "pickInApp"), reply_markup: { inline_keyboard: open ? [open] : [] } })
        return
      }
      if (cur.getBool("needs_link") && this.linkGate(app, k, cur, lang)) {
        answer(this.t(lang, "linkInApp"))
        const open = this.openButton(app, lang)
        this.tg("sendMessage", { chat_id: chat, parse_mode: "HTML", text: esc(k.getString("title")) + "\n" + this.t(lang, "linkInApp"), reply_markup: { inline_keyboard: open ? [open] : [] } })
        return
      }
      const mode = this.hoursMode(app, cur, flow)
      if (mode === "none") { tryFinish(k, 0); return }
      // ask for the hours first
      let est = 0
      try { est = round2(parseFloat((jsonOf(k, "est_plan") || {})[cur.id]) || 0) } catch (e) {}
      const opts = [0.5, 1, 2, 3, 4]
      if (est > 0 && opts.indexOf(est) < 0) opts.push(est)
      opts.sort((a, b) => a - b)
      const btns = opts.map((h) => ({ text: h + " h", callback_data: "h:" + k.id + ":" + h }))
      const kb = [btns.slice(0, 3), btns.slice(3)]
      if (mode === "optional" || this.openParts(app, k.id, cur.id).some((l) => l.getString("user") === user.id)) kb.push([{ text: "0 h", callback_data: "h:" + k.id + ":0" }])
      answer("")
      const team = k.getStringSlice("helpers").length ? "\n" + this.t(lang, "teamSame") : ""
      this.tg("sendMessage", { chat_id: chat, parse_mode: "HTML", text: fill(this.t(lang, "hoursQ"), { title: esc(k.getString("title") + " · " + ((lang === "km" && cur.getString("name_km")) || cur.getString("name"))) }) + team, reply_markup: { inline_keyboard: kb.filter((r) => r.length) } })
      return
    }
    if (parts[0] === "h") {
      const k = ownTask(parts[1]); const h = parseFloat(parts[2])
      if (!k || !(h >= 0)) { answer(this.t(lang, "notAllowed")); return }
      tryFinish(k, h)
      return
    }
    if (parts[0] === "dy" || parts[0] === "dn") {
      const clear = () => { if (chat && mid) this.tg("editMessageReplyMarkup", { chat_id: chat, message_id: mid, reply_markup: { inline_keyboard: [] } }) }
      let k = null
      try { k = app.findRecordById("tasks", parts[1]) } catch (e) {}
      if (!k) { answer(this.t(lang, "delGone")); clear(); return }
      try {
        const r = require(`${__hooks}/lib/due.js`).decide(app, user, k, parts[2], parts[0] === "dy")
        const done = this.t(lang, r.approved ? "dueApproved" : "dueRejected")
        answer(done)
        if (chat && mid) this.tg("editMessageText", { chat_id: chat, message_id: mid, parse_mode: "HTML", text: "📅 " + esc(k.getString("title")) + "\n" + (r.approved ? "✅ " : "❌ ") + done + " · " + this.shortDate(r.to) })
      } catch (err) {
        answer(String((err && err.message) || err).substring(0, 190))
        const req = jsonOf(k, "due_req")
        if (!req || req.id !== parts[2]) clear()
      }
      return
    }
    if (parts[0] === "dx" || parts[0] === "dk") {
      let k = null
      try { k = app.findRecordById("tasks", parts[1]) } catch (e) {}
      const clear = () => { if (chat && mid) this.tg("editMessageReplyMarkup", { chat_id: chat, message_id: mid, reply_markup: { inline_keyboard: [] } }) }
      if (!k || !k.getString("del_by")) { answer(this.t(lang, "delGone")); clear(); return }
      if (!this.canDelete(app, user, k)) { answer(this.t(lang, "notAllowed")); return }
      const asker = k.getString("del_by"), title = k.getString("title")
      if (parts[0] === "dx") {
        this.removeTaskWork(app, k.id)
        app.delete(k)
        if (asker !== user.id) this.notify(app, asker, "delok", { by: user.id, title: title })
        answer(this.t(lang, "taskDeleted"))
      } else {
        k.set("del_by", ""); k.set("del_reason", ""); k.set("del_at", "")
        app.save(k)
        if (asker !== user.id) this.notify(app, asker, "delno", { by: user.id, task: k.id, title: title })
        answer(this.t(lang, "taskKept"))
      }
      clear()
      return
    }
    if (parts[0] === "ra") {
      let r = null
      try { r = app.findRecordById("reports", parts[1]) } catch (e) {}
      const role = user.getString("role")
      let ownerRole = ""
      try { ownerRole = app.findRecordById("users", r.getString("user")).getString("role") } catch (e) {}
      const allowed = r && r.getString("user") !== user.id && (role === "admin" || (role === "manager" && ["staff", "supervisor", "assistant"].indexOf(ownerRole) >= 0))
      if (!allowed) { answer(this.t(lang, "notAllowed")); return }
      if (r.getString("status") === "pending") {
        r.set("status", "approved"); r.set("decided_by", user.id); r.set("decided_at", this.ict().stamp); r.set("comment", "")
        app.save(r)
      }
      answer(this.t(lang, "approved"))
      if (chat && mid) this.tg("editMessageReplyMarkup", { chat_id: chat, message_id: mid, reply_markup: { inline_keyboard: [] } })
      return
    }
    answer("")
  }
}
