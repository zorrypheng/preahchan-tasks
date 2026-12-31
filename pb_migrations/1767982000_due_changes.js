/// <reference path="../pb_data/types.d.ts" />
// Due date extensions: due_log = the history of date changes on a task, due_req = a later date waiting for a boss.
// Both are written only by the server (POST /api/pc/due, revision rounds and the tasks update hook).
migrate((app) => {
  const c = app.findCollectionByNameOrId("tasks")
  if (!c.fields.getByName("due_log")) c.fields.add(new JSONField({ name: "due_log", maxSize: 200000 }))
  if (!c.fields.getByName("due_req")) c.fields.add(new JSONField({ name: "due_req", maxSize: 5000 }))
  app.save(c)
}, (app) => {})
