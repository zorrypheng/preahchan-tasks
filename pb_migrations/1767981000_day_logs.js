/// <reference path="../pb_data/types.d.ts" />
// Save today's work: hours saved while a stage is still being worked on.
// part = a daily save (hours count, KPI doesn't); pct = how far along (a guess, never used for KPI);
// cont = the Finish log of work that had daily saves (counts for KPI even with 0 hours left to add).
migrate((app) => {
  const c = app.findCollectionByNameOrId("work_logs")
  if (!c.fields.getByName("part")) c.fields.add(new BoolField({ name: "part" }))
  if (!c.fields.getByName("pct")) c.fields.add(new NumberField({ name: "pct", min: 0, max: 100, onlyInt: true }))
  if (!c.fields.getByName("cont")) c.fields.add(new BoolField({ name: "cont" }))
  app.save(c)
}, (app) => {})
