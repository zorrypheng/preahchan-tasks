/// <reference path="../pb_data/types.d.ts" />
// Security fix: when nobody is logged in, @request.auth.id is "" and PocketBase reads an empty field or relation as ""
// too. So `plan ~ @request.auth.id` (any text contains "") and `helpers.id ?= @request.auth.id` (a task without helpers)
// were true for a visitor without an account, who could then list and even change tasks, work logs, attachments and
// revisions. Every rule that looks at @request.auth now also requires a logged-in user; for logged-in people nothing
// changes. Public pages (proposal, approval, doc share) use server routes, not these rules.
migrate((app) => {
  const guard = '@request.auth.id != "" && ('
  const fix = (rule) => {
    if (rule === null || rule === undefined) return rule
    const s = String(rule)
    return (s.indexOf("@request.auth") >= 0 && !/^\s*@request\.auth\.id\s*!=\s*""/.test(s) && s.indexOf(guard) !== 0) ? guard + s + ")" : rule
  }
  app.findAllCollections().forEach((c) => {
    if (c.system) return
    try {
      const before = [c.listRule, c.viewRule, c.createRule, c.updateRule, c.deleteRule].join("|")
      c.listRule = fix(c.listRule); c.viewRule = fix(c.viewRule); c.createRule = fix(c.createRule)
      c.updateRule = fix(c.updateRule); c.deleteRule = fix(c.deleteRule)
      if ([c.listRule, c.viewRule, c.createRule, c.updateRule, c.deleteRule].join("|") !== before) { app.save(c); console.log("auth guard added: " + c.name) }
    } catch (err) { console.log("auth guard failed for " + c.name + ": " + err) }
  })
}, (app) => {})
