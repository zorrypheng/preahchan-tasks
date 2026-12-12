/// <reference path="../pb_data/types.d.ts" />
// Proposals: the library of reusable blocks (prop_lib: services, packages, deliverables, extra fees, objectives,
// results, roadmap templates, responsibilities, terms) and the proposals made from it (proposals).
// A proposal keeps its own copy of every block (data json), so later library edits never change a sent proposal.
// The client opens it at /p.html#TOKEN without login through /api/pc/prop/{token} (main.pb.js).
// Only admin and manager can see or change either collection. Starter blocks have no prices and use {client};
// this repository is public, so prices, names and private links are added in the app. Errors are logged.
migrate((app) => {
  const ed = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\")"
  let fresh = false
  try { app.findCollectionByNameOrId("prop_lib") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_proplib00001", "name": "prop_lib", "type": "base",
        "listRule": ed, "viewRule": ed, "createRule": ed, "updateRule": ed, "deleteRule": ed,
        "fields": [
          { "name": "kind", "type": "select", "values": ["service", "package", "deliv", "extra", "objective", "result", "roadmap", "resp", "term"], "maxSelect": 1, "required": true },
          { "name": "title", "type": "text", "max": 200, "required": true },
          { "name": "body", "type": "text", "max": 8000 },
          { "name": "price", "type": "number", "min": 0 },
          { "name": "unit", "type": "text", "max": 40 },
          { "name": "grp", "type": "text", "max": 80 },
          { "name": "per", "type": "number", "min": 0 },
          { "name": "lines", "type": "json", "maxSize": 40000 },
          { "name": "images", "type": "file", "maxSelect": 8, "maxSize": 15728640, "protected": true, "thumbs": ["600x0"],
            "mimeTypes": ["image/jpeg", "image/png", "image/webp"] },
          { "name": "sort", "type": "number" },
          { "name": "off", "type": "bool" },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ] }], false)
      fresh = true
    } catch (err) { console.log("prop_lib failed: " + err) }
  }
  try { app.findCollectionByNameOrId("proposals") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_proposals001", "name": "proposals", "type": "base",
        "listRule": ed, "viewRule": ed, "createRule": ed, "updateRule": ed, "deleteRule": ed,
        "fields": [
          { "name": "number", "type": "text", "max": 30 },
          { "name": "title", "type": "text", "max": 200 },
          { "name": "client", "type": "relation", "collectionId": "pc_clients00001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "client_name", "type": "text", "max": 150, "required": true },
          { "name": "contact", "type": "text", "max": 150 },
          { "name": "type", "type": "select", "values": ["retainer", "packages", "menu"], "maxSelect": 1, "required": true },
          { "name": "date", "type": "text", "max": 10 },
          { "name": "valid_until", "type": "text", "max": 10 },
          { "name": "months", "type": "number", "min": 0, "max": 60 },
          { "name": "status", "type": "select", "values": ["draft", "sent", "viewed", "accepted", "lost", "expired"], "maxSelect": 1 },
          { "name": "token", "type": "text", "max": 64 },
          { "name": "data", "type": "json", "maxSize": 2000000 },
          { "name": "price", "type": "json", "maxSize": 40000 },
          { "name": "imgs", "type": "file", "maxSelect": 12, "maxSize": 15728640, "protected": true, "thumbs": ["600x0"],
            "mimeTypes": ["image/jpeg", "image/png", "image/webp"] },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "owner", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "sent_at", "type": "text", "max": 20 },
          { "name": "viewed_at", "type": "text", "max": 20 },
          { "name": "last_view", "type": "text", "max": 20 },
          { "name": "views", "type": "number", "min": 0 },
          { "name": "accepted_at", "type": "text", "max": 20 },
          { "name": "accept", "type": "json", "maxSize": 20000 },
          { "name": "sig", "type": "file", "maxSelect": 1, "maxSize": 1048576, "protected": true, "mimeTypes": ["image/png"] },
          { "name": "lost_reason", "type": "text", "max": 500 },
          { "name": "note", "type": "text", "max": 5000 },
          { "name": "log", "type": "json", "maxSize": 100000 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ],
        "indexes": ["CREATE UNIQUE INDEX idx_proposals_token ON proposals (token) WHERE token != ''"] }], false)
    } catch (err) { console.log("proposals failed: " + err) }
  }
  if (!fresh) return
  try {
    const col = app.findCollectionByNameOrId("prop_lib")
    let n = 0
    const add = (kind, title, o) => {
      o = o || {}
      const r = new Record(col)
      r.set("kind", kind); r.set("title", title); r.set("body", o.body || ""); r.set("price", o.price || 0); r.set("unit", o.unit || "")
      r.set("grp", o.grp || ""); r.set("per", o.per || 0); r.set("lines", o.lines || []); r.set("sort", n += 10)
      app.save(r)
    }
    // objectives
    add("objective", "Maximize brand awareness & visibility", { body: "Expand {client}'s digital footprint across key social platforms so the brand stays top-of-mind for prospective customers." })
    add("objective", "Educate & engage the market", { body: "Deliver valuable, informative and engaging content that helps the audience understand {client}'s products, services and unique value, and encourages interaction." })
    add("objective", "Establish industry credibility", { body: "Use real project showcases, customer experiences and professional visuals to build trust and authority." })
    add("objective", "Drive targeted lead generation", { body: "Turn audience engagement into real business opportunities: qualified inquiries and messages from prospective customers." })
    // services
    const svc = [
      ["Content strategy", "Data-driven planning: a content strategy built around {client}'s ideal customer, so every post and video supports the sales funnel."],
      ["Performance & lead analytics", "We analyse campaign data and audience behaviour to qualify inquiries and keep improving the marketing for more conversions."],
      ["Social media management", "End-to-end scheduling, publishing and community management on Facebook, Instagram and TikTok, with one consistent brand voice."],
      ["Paid ads management & optimization", "Campaign setup, precise audience targeting, A/B testing and daily budget optimization on Facebook and TikTok."],
      ["Creative graphic design", "High-resolution designs for digital posters, promotions and printed material (e.g. banner standees), made for {client}'s brand identity."],
      ["UGC videos", "End-to-end production of user-generated-content style videos made for storytelling and paid-ad performance."],
      ["Professional videography", "High-quality videos with strong creative hooks that show {client}'s identity, services and promotions, plus a brand highlight video."],
      ["Commercial photography", "Planned photo sessions on location or in the studio, professional editing and retouching, and a gallery of high-resolution images."],
      ["Food & drink photos on white background", "From 10 pictures, 2 or 3 angles per item.", "start from"],
      ["Styling & lifestyle photography", "Up to 5 products in one concept setup: 1–2 hero shots plus every product single shot. Props are not included.", "start from"],
      ["Event photo & video", "Up to 8 hours of shooting. Delivery: 1 master video, 1 short video and all photos edited.", "start from"]
    ]
    svc.forEach((s) => add("service", s[0], { body: s[1], unit: s[2] || "" }))
    // deliverables per month
    const dl = [["Founder / introduction videos", 2, "videos"], ["Advertisement videos", 1, "videos"], ["Educational / branding / behind-the-scenes videos", 3, "videos"],
      ["Sales graphic designs", 3, "designs"], ["Trending / educational graphic designs", 5, "designs"], ["On-location photo & video shooting", 2, "sessions"]]
    dl.forEach((d) => add("deliv", d[0], { per: d[1], unit: d[2] }))
    // extra fees
    add("extra", "Extra shooting session", { unit: "per session" })
    add("extra", "Extra graphic design", { unit: "per design" })
    add("extra", "Extra UGC video", { unit: "per video" })
    add("extra", "Extra round of revisions", { unit: "per round" })
    // packages
    add("package", "Starter", { unit: "/ month", lines: ["Content plan 1 month ahead", "[number] graphic designs / month", "[number] videos / month", "Ads management up to $[amount] / month"] })
    add("package", "Growth", { unit: "/ month", lines: ["Marketing strategy 3 months ahead", "[number] graphic designs / month", "[number] UGC / promotional videos / month", "[number] shooting sessions / month", "Ads management up to $[amount] / month", "Monthly report"] })
    add("package", "Full", { unit: "/ month", lines: ["Marketing strategy 3 months ahead", "[number] graphic designs / month", "[number] videos / month", "[number] shooting sessions / month", "Event photo & video [number] times / month", "Ads management up to $[amount] / month", "Monthly report and strategy meeting"] })
    // results
    add("result", "Reach", { body: "[number] people reached per month by month {months}." })
    add("result", "Leads", { body: "[number] qualified messages / inquiries per month." })
    add("result", "Content", { body: "[number] posts and videos published every month, on time." })
    // roadmaps
    add("roadmap", "General: 3 months", { grp: "General", lines: [
      { title: "Month 1 – Brand awareness", sub: "Who are we?", body: "Introduce {client}, its services and brand identity.\n- Founder introduction and company story\n- Ad video introducing the main service\n- Behind the scenes: the team" },
      { title: "Month 2 – Value", sub: "Why does it matter to you?", body: "Show customers the benefits and the value of {client}'s products and services.\n- Educational videos\n- Customer benefit graphics\n- Promotional campaign" },
      { title: "Month 3 – Trust & conversion", sub: "Why choose us?", body: "Build trust and turn interest into sales.\n- Customer testimonials\n- Quality and process\n- Why choose us ad" }] })
    add("roadmap", "Home & renovation: 4 months", { grp: "Home & renovation", lines: [
      { title: "Month 1 – Brand awareness", sub: "Who are we?", body: "Introduce the company, services and brand identity.\n- **Founder (2 videos):** introduction and company story\n- **Ad video (1):** introduction to the renovation services\n- **Educational (1):** the renovation process\n- **Branding (1):** company values and expertise\n- **Behind the scenes (1):** team introduction" },
      { title: "Month 2 – Customer benefits", sub: "Why should you renovate your home?", body: "Show how renovation improves comfort, property value and long-term convenience.\n- **Founder (2 videos):** lifestyle improvement; modern living\n- **Ad video (1):** increase property value\n- **Educational (1):** safety & maintenance of ageing structures\n- **Branding (2):** cost efficiency; better use of space" },
      { title: "Month 3 – Services & capabilities", sub: "What can we do for your home?", body: "Show the services, workmanship and project experience.\n- **Founder (2 videos):** design inspiration; before & after\n- **Ad video (1):** service showcase\n- **Educational (1):** 3 things we check before a renovation\n- **Behind the scenes (1):** the working process\n- **Branding (1):** quality & materials" },
      { title: "Month 4 – Trust & conversion", sub: "Why choose us?", body: "Convince customers that {client} is the right choice.\n- **Founder (2 videos):** customer testimonials; quality assurance\n- **Ad video (1):** why choose us\n- **Educational (1):** the professional team\n- **Behind the scenes (1):** previous projects" }] })
    // responsibilities
    add("resp", "A. Video production & content strategy", { grp: "us", body: "- Propose creative video concepts and content strategies aligned with {client}'s objectives\n- Write scripts, hooks and the creative direction\n- Prepare and coordinate every shoot\n- Film and complete post-production editing" })
    add("resp", "B. Graphic design & brand consistency", { grp: "us", body: "- Design graphics based on briefs and promotions\n- Follow {client}'s brand guidelines for visual consistency" })
    add("resp", "C. Campaign execution & revisions", { grp: "us", body: "- Send every video draft and design for review\n- Make revisions from consolidated feedback\n- Schedule and publish approved content\n- Manage and optimize paid campaigns for reach and leads" })
    add("resp", "D. Reporting & planning", { grp: "us", body: "- **Monthly review:** finished tasks, published content and deliverables\n- **Next month:** content calendar and strategy\n- **Ads insights:** results and recommendations for budget and conversion" })
    add("resp", "A. Information & materials", { grp: "client", body: "- Provide accurate company information, updates, service details and offers\n- Provide logos, brand guidelines and other materials\n- Check that technical information is correct before content is made" })
    add("resp", "B. Review & approval", { grp: "client", body: "- Review drafts and give consolidated feedback within the agreed time\n- Check technical and promotional information before approving\n- Give final sign-off before anything is published" })
    add("resp", "C. Coordination", { grp: "client", body: "- Name one main contact person for the agency\n- Tell us early about changes in strategy, services or promotions\n- Approve on time so the plan stays on schedule" })
    // terms
    add("term", "Payment terms", { body: "**Option A – Monthly retainer:** invoices are issued and paid monthly. Tasks are scoped to that month; if work is delayed by the client (pending approvals, missing materials, late feedback) the monthly payment is still due. Unfinished tasks do not roll over. Extra tasks beyond the monthly scope are charged separately.\n**Option B – Milestones:** the total fee is split by the contract length (e.g. 4 × 25%). We invoice each part when that share of the agreed tasks is complete." })
    add("term", "Ad spend & tax", { body: "The advertising budget (Facebook, TikTok…) and any taxes are paid to Preahchan Digital in full before campaigns start. Agency fees do not include ad spend." })
    add("term", "Cancellation", { body: "If the client ends the contract early, the 30% deposit is not refundable. If Preahchan Digital cancels, the deposit is refunded in full." })
    add("term", "Revisions", { body: "Up to 3 rounds of revisions per design or video. Further rounds are charged as an extra." })
    add("term", "Communication", { body: "Briefs, feedback and approvals go through the named project manager or the official Telegram group. Please don't message individual creative staff for tasks or approvals." })
    add("term", "Files & storage", { body: "Final files are kept on our servers for 14 days after approval. After that, please provide a drive for long-term storage." })
    add("term", "Working hours", { body: "Monday to Friday 08:00–17:00 and Saturday 08:00–12:00." })
  } catch (err) { console.log("prop_lib seed failed: " + err) }
}, (app) => {
  ["proposals", "prop_lib"].forEach((n) => { try { app.delete(app.findCollectionByNameOrId(n)) } catch (e) {} })
})
