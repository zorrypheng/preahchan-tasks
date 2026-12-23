/// <reference path="../pb_data/types.d.ts" />
// Client satisfaction: after approving on /a.html the client may give 1 to 5 stars and a comment.
// Kept on the approval link record (0 = not rated). Written only by POST /api/pc/ap/{token}/rate.
migrate((app) => {
  const c = app.findCollectionByNameOrId("approvals")
  if (!c.fields.getByName("rating")) c.fields.add(new NumberField({ name: "rating", min: 0, max: 5, onlyInt: true }))
  if (!c.fields.getByName("rating_note")) c.fields.add(new TextField({ name: "rating_note", max: 1000 }))
  if (!c.fields.getByName("rated_at")) c.fields.add(new TextField({ name: "rated_at", max: 20 }))
  app.save(c)
}, (app) => {})
