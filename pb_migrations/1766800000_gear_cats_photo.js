/// <reference path="../pb_data/types.d.ts" />
// Equipment categories become a list managers can add to (gear_cats, filled with the 8 earlier ones),
// equipment.cat points to it (the old fixed equipment.category stays but is no longer used),
// and each equipment item can have a photo. Errors are logged.
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  let fresh = false
  try { app.findCollectionByNameOrId("gear_cats") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_gearcats0001", "name": "gear_cats", "type": "base",
        "listRule": "@request.auth.id != \"\"", "viewRule": "@request.auth.id != \"\"", "createRule": mgr, "updateRule": mgr, "deleteRule": mgr,
        "fields": [
          { "name": "name", "type": "text", "max": 60, "required": true },
          { "name": "name_km", "type": "text", "max": 80 },
          { "name": "sort", "type": "number", "min": 0, "max": 100000 },
          { "name": "key", "type": "text", "max": 20 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ] }], false)
      fresh = true
    } catch (err) { console.log("gear_cats failed: " + err) }
  }
  try {
    const c = app.findCollectionByNameOrId("equipment")
    if (!c.fields.getByName("cat")) c.fields.add(new RelationField({ name: "cat", collectionId: "pc_gearcats0001", maxSelect: 1, cascadeDelete: false }))
    if (!c.fields.getByName("photo")) c.fields.add(new FileField({ name: "photo", maxSelect: 1, maxSize: 10485760, mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"], thumbs: ["120x120", "600x0"], protected: true }))
    app.save(c)
  } catch (err) { console.log("equipment cat/photo failed: " + err) }
  if (!fresh) return
  try {
    const col = app.findCollectionByNameOrId("gear_cats"), ids = {}
    const seed = [["camera", "Camera", "កាមេរ៉ា"], ["lens", "Lens", "កែវថត"], ["light", "Light", "ភ្លើង"], ["audio", "Audio", "សំឡេង"], ["stand", "Stand / tripod", "ជើងទ្រ"],
      ["power", "Battery / power", "ថ្ម / ភ្លើង"], ["props", "Props", "សម្ភារៈឈុតឆាក"], ["other", "Other", "ផ្សេងៗ"]]
    seed.forEach((x, i) => { const r = new Record(col); r.set("key", x[0]); r.set("name", x[1]); r.set("name_km", x[2]); r.set("sort", (i + 1) * 10); app.save(r); ids[x[0]] = r.id })
    app.findRecordsByFilter("equipment", "id != ''", "", 5000, 0).forEach((e) => { e.set("cat", ids[e.getString("category")] || ids.other); app.saveNoValidate(e) })
  } catch (err) { console.log("gear_cats seed failed: " + err) }
}, (app) => {})
