use training_db

db.training_types.deleteMany({})

db.training_types.insertMany([
  { name: "PUSH",  description: "Exercises involving a pushing motion — chest, shoulders, triceps." },
  { name: "PULL",  description: "Exercises involving a pulling motion — back, biceps, rear delts." },
  { name: "LEGS",  description: "Lower body exercises — quads, hamstrings, glutes, calves." },
  { name: "MIXED", description: "Circuit or full-body sessions combining multiple movement patterns." }
])
