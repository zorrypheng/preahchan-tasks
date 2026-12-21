/// <reference path="../pb_data/types.d.ts" />
// People planned for a later stage (for example the shooter) can already open the task, but not its files:
// storyboard pictures and references showed as broken images and they couldn't add files. Attachments now follow
// the task: anyone in the stage plan can see them and add their own. Needs the login guard from 1767500100.
migrate((app) => {
  const c = app.findCollectionByNameOrId("attachments")
  const guard = '@request.auth.id != "" && ('
  const add = (rule, from, to) => {
    if (rule === null || rule === undefined) return rule
    let s = String(rule)
    if (s.indexOf(to) >= 0 || s.indexOf(from) < 0) return rule
    s = s.replace(from, to)
    return s.indexOf(guard) === 0 ? s : guard + s + ")"
  }
  c.listRule = add(c.listRule, "task.assignee = @request.auth.id ||", "task.assignee = @request.auth.id || task.plan ~ @request.auth.id ||")
  c.viewRule = add(c.viewRule, "task.assignee = @request.auth.id ||", "task.assignee = @request.auth.id || task.plan ~ @request.auth.id ||")
  c.createRule = add(c.createRule, "@request.body.task.assignee = @request.auth.id ||", "@request.body.task.assignee = @request.auth.id || @request.body.task.plan ~ @request.auth.id ||")
  app.save(c)
}, (app) => {})
