/// <reference path="../pb_data/types.d.ts" />
// Client links for the monthly report (/r.html#TOKEN, no login). One per client and month; it keeps a copy of the
// report as it was when an admin or manager made or updated it. Only the server writes; only admin/manager read.
// Routes: POST /api/pc/mr, /api/pc/mr/stop; public GET /api/pc/mr/{token}.
migrate((app) => {
  const mgr = "@request.auth.id != \"\" && (@request.auth.role = \"admin\" || @request.auth.role = \"manager\")"
  try { app.findCollectionByNameOrId("monthly_links") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_monthlylnk01", "name": "monthly_links", "type": "base",
        "listRule": mgr, "viewRule": mgr, "createRule": null, "updateRule": null, "deleteRule": null,
        "fields": [
          { "name": "client", "type": "relation", "collectionId": app.findCollectionByNameOrId("clients").id, "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "month", "type": "text", "max": 7 },
          { "name": "token", "type": "text", "max": 64 },
          { "name": "lang", "type": "text", "max": 2 },
          { "name": "note", "type": "text", "max": 1000 },
          { "name": "data", "type": "json", "maxSize": 600000 },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "shared_at", "type": "text", "max": 20 },
          { "name": "views", "type": "number", "min": 0 },
          { "name": "viewed_at", "type": "text", "max": 20 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ],
        "indexes": ["CREATE UNIQUE INDEX idx_monthly_links_cm ON monthly_links (client, month)", "CREATE UNIQUE INDEX idx_monthly_links_token ON monthly_links (token) WHERE token != ''"] }], false)
    } catch (err) { console.log("monthly_links failed: " + err) }
  }
}, (app) => {})
