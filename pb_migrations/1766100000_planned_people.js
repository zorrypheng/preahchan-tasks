/// <reference path="../pb_data/types.d.ts" />
// 1) People planned for a later stage (for example the shooter) can open the task and set its shoot schedule
//    before the task reaches their stage. 2) Fill the 2026 holiday list, which the calendar migration missed.
migrate((app) => {
  try {
    const c = app.findCollectionByNameOrId("tasks")
    const add = (rule) => rule && rule.indexOf("plan ~ @request.auth.id") < 0
      ? rule.replace("assignee = @request.auth.id ||", "assignee = @request.auth.id || plan ~ @request.auth.id ||") : rule
    c.listRule = add(c.listRule); c.viewRule = add(c.viewRule); c.updateRule = add(c.updateRule)
    app.save(c)
  } catch (err) { console.log("planned people rule failed: " + err) }
  try {
    const col = app.findCollectionByNameOrId("holidays")
    const have = app.findRecordsByFilter("holidays", "date >= '2026-01-01' && date <= '2026-12-31'", "", 1, 0)
    if (!have.length) {
      const list = [["2026-01-01", "International New Year's Day", "ទិវាចូលឆ្នាំសកល"], ["2026-01-07", "Victory over Genocide Day", "ទិវាជ័យជម្នះលើរបបប្រល័យពូជសាសន៍"], ["2026-03-08", "International Women's Day", "ទិវានារីអន្តរជាតិ"], ["2026-04-14", "Khmer New Year", "ពិធីបុណ្យចូលឆ្នាំខ្មែរ"], ["2026-04-15", "Khmer New Year", "ពិធីបុណ្យចូលឆ្នាំខ្មែរ"], ["2026-04-16", "Khmer New Year", "ពិធីបុណ្យចូលឆ្នាំខ្មែរ"], ["2026-05-01", "International Labour Day · Visak Bochea", "ទិវាពលកម្មអន្តរជាតិ · ពិធីបុណ្យវិសាខបូជា"], ["2026-05-05", "Royal Ploughing Ceremony (check date)", "ព្រះរាជពិធីច្រត់ព្រះនង្គ័ល"], ["2026-05-14", "King Norodom Sihamoni's Birthday", "ព្រះរាជពិធីបុណ្យចម្រើនព្រះជន្ម"], ["2026-06-18", "Queen Mother's Birthday", "ព្រះរាជពិធីបុណ្យចម្រើនព្រះជន្ម សម្តេចម៉ែ"], ["2026-09-24", "Constitution Day", "ទិវាប្រកាសរដ្ឋធម្មនុញ្ញ"], ["2026-10-10", "Pchum Ben", "ពិធីបុណ្យភ្ជុំបិណ្ឌ"], ["2026-10-11", "Pchum Ben", "ពិធីបុណ្យភ្ជុំបិណ្ឌ"], ["2026-10-12", "Pchum Ben", "ពិធីបុណ្យភ្ជុំបិណ្ឌ"], ["2026-10-15", "Commemoration of King Father Norodom Sihanouk", "ទិវាប្រារព្ធពិធីគោរពព្រះវិញ្ញាណក្ខន្ធ ព្រះករុណាព្រះបាទសម្តេចព្រះនរោត្តម សីហនុ"], ["2026-10-29", "King's Coronation Day", "ព្រះរាជពិធីគ្រងព្រះបរមរាជសម្បត្តិ"], ["2026-11-09", "Independence Day", "ពិធីបុណ្យឯករាជ្យជាតិ"], ["2026-11-23", "Water Festival", "ព្រះរាជពិធីបុណ្យអុំទូក"], ["2026-11-24", "Water Festival", "ព្រះរាជពិធីបុណ្យអុំទូក"], ["2026-11-25", "Water Festival", "ព្រះរាជពិធីបុណ្យអុំទូក"]]
      list.forEach((h) => { const r = new Record(col); r.set("date", h[0]); r.set("name", h[1]); r.set("name_km", h[2]); app.save(r) })
    }
  } catch (err) { console.log("holiday list (2) failed: " + err) }
}, (app) => {})
