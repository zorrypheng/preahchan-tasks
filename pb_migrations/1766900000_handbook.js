/// <reference path="../pb_data/types.d.ts" />
// Company handbook: chapters managers write (handbook) and each person's "I have read and agree" (handbook_ack).
// The handbook's version is the latest major_at of its chapters; an ack counts for the version it names.
// Starter chapters are filled once, with [brackets] where the owner adds names, links and numbers in the app
// (this repository is public, so no names or private links here). Errors are logged.
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  let fresh = false
  try { app.findCollectionByNameOrId("handbook") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_handbook0001", "name": "handbook", "type": "base",
        "listRule": "@request.auth.id != \"\"", "viewRule": "@request.auth.id != \"\"", "createRule": mgr, "updateRule": mgr, "deleteRule": mgr,
        "fields": [
          { "name": "title", "type": "text", "max": 120, "required": true },
          { "name": "body", "type": "text", "max": 200000 },
          { "name": "sort", "type": "number", "min": 0, "max": 1000000 },
          { "name": "major_at", "type": "text", "max": 40 },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ] }], false)
      fresh = true
    } catch (err) { console.log("handbook failed: " + err) }
  }
  try { app.findCollectionByNameOrId("handbook_ack") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_hbookack0001", "name": "handbook_ack", "type": "base",
        "listRule": "user = @request.auth.id || " + mgr, "viewRule": "user = @request.auth.id || " + mgr,
        "createRule": "@request.auth.id != \"\" && user = @request.auth.id", "updateRule": null, "deleteRule": null,
        "fields": [
          { "name": "user", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "ver", "type": "text", "max": 40, "required": true },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ],
        "indexes": ["CREATE UNIQUE INDEX idx_hbookack_user_ver ON handbook_ack (user, ver)"] }], false)
    } catch (err) { console.log("handbook_ack failed: " + err) }
  }
  if (!fresh) return
  try {
    const col = app.findCollectionByNameOrId("handbook"), ver = new Date().toISOString()
    const ch = [
      ["Welcome 👋", `<p>Welcome to Preahchan Digital! This handbook is the one place for how we work: who we are, our rules, our tools and who to ask. Read it in your first week, then confirm at the bottom of the page.</p>`],
      ["Company & culture 🚀", `<ul><li><b>Slogan:</b> One-stop digital service for SMEs</li><li><b>Mission:</b> Grow every kind of business to its next step. 🌱</li><li><b>Vision:</b> Bring the importance of the digital world to SMEs. 💡</li><li><b>Office:</b> St 123, Khan Boeng Keng Kang, Phnom Penh 📍</li></ul>
<h3>Our principle</h3><p>We don't just craft new things, we <b>elevate what already exists</b>. We take an inspiration and turn it into work of equal or better quality, so we keep exceeding what our clients expect.</p>
<h3>Our core values</h3><ol><li><b>Elevate:</b> every piece of work should be better than the reference.</li><li><b>Own it:</b> finish what you start, on time, and say early when you're stuck.</li><li><b>Client first:</b> understand the client's business, not just the brief.</li><li><b>Learn fast:</b> try new tools and trends, and share what you learn.</li><li><b>One team:</b> help each other; a project wins or loses together.</li></ol>`],
      ["Our services 💼", `<p>We are a full-service agency that helps SMEs grow through three services:</p><ul><li><b>Video &amp; Photography:</b> corporate videos, product and food photography, professional portraits. SOP: [link]</li><li><b>Digital Marketing for SMEs:</b> campaigns, social media management, content creation and ads. SOP: [link]</li><li><b>Event Planning:</b> corporate gatherings and product launches, from logistics to on-site management. SOP: coming soon</li></ul>`],
      ["Working hours & location ⏰", `<ul><li><b>Office hours:</b> Monday to Friday 8:00–17:00 (lunch [12:00–13:00]), Saturday 8:00–12:00.</li><li><b>Work from home:</b> 1 day per month. Ask your manager at least [1 day] before.</li><li><b>Public holidays:</b> 21 days in 2026 (official list attached in Files).</li><li><b>Shoot days:</b> hours follow the shoot schedule in the app; [extra hours count as overtime / time off in lieu].</li></ul>`],
      ["Leave & benefits 🗓️", `<blockquote>Applies to full-time staff who have passed probation ([X] months).</blockquote>
<table><tbody><tr><td><b>Leave</b></td><td><b>Days</b></td><td><b>Notes</b></td></tr><tr><td>Annual leave</td><td>[16 or 18] days / year</td><td>1.5 days a month. Request [3] days before.</td></tr><tr><td>Sick leave</td><td>7 days / year</td><td>Max 2 days a month. Medical note for 2+ days in a row.</td></tr><tr><td>Paternity leave</td><td>7 days</td><td>For new fathers.</td></tr><tr><td>Maternity leave</td><td>[60 or 90] days</td><td>After 1 year of service, at half of basic salary.</td></tr></tbody></table>
<ul><li><b>How to request leave:</b> message [name] on Telegram at least [3] days before, except when you're sick.</li><li><b>Sales commission:</b> 10% of the paid invoice value for clients you bring in. [Who is eligible, which invoices, when it's paid]</li><li><b>KPI bonus:</b> [rule]</li><li><b>Payday:</b> [date] each month.</li></ul>`],
      ["Attendance & discipline ⏱️", `<ul><li>Arriving after [8:10] counts as late.</li><li>Every <b>4 lates</b> in a month: [rule being reviewed].</li><li>Discipline steps: verbal warning → written warning → final warning → dismissal.</li><li><b>Resignation:</b> give [15 days / 1 month] notice in writing and hand over all files and equipment.</li></ul>`],
      ["Code of conduct 🧭", `<ul><li><b>Dress code:</b> smart casual in the office; on shoots, [black or brand T-shirt] and closed shoes.</li><li><b>Confidentiality:</b> client files, prices and unreleased work stay inside the company.</li><li><b>Personal social media:</b> post our work only after the client has published it, and tag our page.</li><li><b>AI tools:</b> fine for ideas and drafts. Never upload client confidential files. Always check AI output before it goes to a client.</li><li><b>Equipment:</b> check gear out and in through the app. Report damage or loss the same day.</li></ul>`],
      ["Tools & technology 💻", `<table><tbody><tr><td><b>What</b></td><td><b>Tool</b></td></tr><tr><td>Tasks, stages, hours, KPI, shoots, shot lists, equipment, weekly reports</td><td><b>This app</b> (install it on your phone from the browser menu)</td></tr><tr><td>Team chat and announcements</td><td>Telegram (the app also sends your task notifications there)</td></tr><tr><td>Files and finished projects</td><td>NAS: [inside office link] · [outside office link]</td></tr><tr><td>Design</td><td>Adobe Creative Cloud, Canva</td></tr><tr><td>Video editing</td><td>CapCut, DaVinci Resolve</td></tr></tbody></table>
<h3>Rules for the app</h3><ul><li>Every job is a task in the app. Press <b>Finish</b> when your stage is done, with the hours you spent. Your KPI and hours come from this.</li><li>Shoots: fill in the shot list and packing list before the shoot day, and check equipment out and back in through the app.</li><li>Client feedback and file links go in the task, not only in Telegram.</li></ul>`],
      ["Meetings 📅", `<ul><li><b>Weekly briefing:</b> every Monday at 13:30. We review this week, plan next week, share news and suggestions.</li><li><b>Monthly one-on-one:</b> in the first week of each month, everyone meets management to talk about performance, the work environment, complaints and ideas for improvement.</li></ul>`],
      ["Your first week ✅", `<ul><li>Get your account for this app and install it on your phone</li><li>Connect your Telegram to the app (Account page)</li><li>Join the team Telegram group</li><li>Get your NAS login</li><li>Get Adobe / Canva access, if your role needs it</li><li>Read this handbook and the SOP for your service, then confirm below</li><li>Give [ID card copy, bank account, CV] to [name]</li><li>Meet your manager to set your weekly KPI</li></ul>`],
      ["Key contacts 📞", `<table><tbody><tr><td><b>Topic</b></td><td><b>Contact</b></td></tr><tr><td>Lateness, leave, resignation, complaints, suggestions</td><td>[name]</td></tr><tr><td>Salary and payroll</td><td>[name]</td></tr><tr><td>Expense receipts</td><td>[name]</td></tr><tr><td>IT and technical support</td><td>[name]</td></tr></tbody></table>`]
    ]
    ch.forEach((x, i) => { const r = new Record(col); r.set("title", x[0]); r.set("body", x[1]); r.set("sort", (i + 1) * 10); r.set("major_at", ver); app.save(r) })
  } catch (err) { console.log("handbook seed failed: " + err) }
}, (app) => {})
