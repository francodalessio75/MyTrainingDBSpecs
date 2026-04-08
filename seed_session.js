use training_db

// ── Resolve training type references ──────────────────────────────────────
const push = db.training_types.findOne({ name: "PUSH" })._id

// ── Resolve exercise references ────────────────────────────────────────────
const elasticFlying     = db.exercises.findOne({ name: "Cable Chest Fly" })._id
const shoulders     = db.exercises.findOne({ name: "Overhead Press" })._id
const triceps     = db.exercises.findOne({ name: "Triceps Pushdown" })._id

// ── Seed ───────────────────────────────────────────────────────────────────
db.sessions.deleteMany({ name: "Push Day" })// Remove this line if you have other sessions having the same name

db.sessions.insertOne({
  date: new Date("2026-04-01"),
  name: "Push Day",
  work_units: [
    {
      type: push,
      total_load_description: "General High Pectorals",
      notes: "",
      executed_sets: [
        { exercise: elasticFlying,   load: 10, load_description: "Green Elastic",         repetitions: 20  },
        { exercise: elasticFlying,   load: 10, load_description: "Green Elastic",         repetitions: 16  },
        { exercise: elasticFlying,   load: 10, load_description: "Green Elastic", repetitions: 16  },
      ]
    },
    {
      type: push,
      total_load_description: "Military Squat",
      notes: "",
      executed_sets: [
        { exercise: shoulders,  load: 10, load_description: "10 Kg Dumbell",        repetitions: 20 },
		{ exercise: shoulders,  load: 10, load_description: "10 Kg Dumbell",        repetitions: 18 },
		{ exercise: shoulders,  load: 10, load_description: "10 Kg Dumbell",        repetitions: 18 },
      ]
    },
	{
      type: push,
      total_load_description: "General Triceps",
      notes: "",
      executed_sets: [
        { exercise: triceps,  load: 3, load_description: "Black Elastic",        repetitions: 20 },
		{ exercise: triceps,  load: 3, load_description: "Black Elastic",        repetitions: 20 },
		{ exercise: triceps,  load: 3, load_description: "Black Elastic",        repetitions: 20 },
      ]
    }
  ],
  total_load_description: "General Push Strernght",
  notes: "Warmed up 10 min on carpet + elastic"
})

print("Session total load (computed):")
db.sessions.aggregate([
  { $match: { _id: result.insertedId } },
  { $unwind: "$work_units" },
  { $unwind: "$work_units.executed_sets" },
  { $group: {
      _id: "$name",
      total_load: { $sum: { $multiply: ["$work_units.executed_sets.load", "$work_units.executed_sets.repetitions"] } }
  }}
]).forEach(r => print("  " + r._id + " → " + r.total_load + " kg·reps"))
print("Seeded " + db.sessions.countDocuments() + " exercises.")