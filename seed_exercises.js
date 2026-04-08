use training_db

// ── Resolve references ─────────────────────────────────────────────────────
const push  = db.training_types.findOne({ name: "PUSH"  })._id
const pull  = db.training_types.findOne({ name: "PULL"  })._id
const legs  = db.training_types.findOne({ name: "LEGS"  })._id

const chest      = db.muscle_groups.findOne({ name: "Chest"      })._id
const back       = db.muscle_groups.findOne({ name: "Back"       })._id
const shoulders  = db.muscle_groups.findOne({ name: "Shoulders"  })._id
const biceps     = db.muscle_groups.findOne({ name: "Biceps"     })._id
const triceps    = db.muscle_groups.findOne({ name: "Triceps"    })._id
const quadriceps = db.muscle_groups.findOne({ name: "Quadriceps" })._id
const hamstrings = db.muscle_groups.findOne({ name: "Hamstrings" })._id
const glutes     = db.muscle_groups.findOne({ name: "Glutes"     })._id
const calves     = db.muscle_groups.findOne({ name: "Calves"     })._id
const core       = db.muscle_groups.findOne({ name: "Core"       })._id

// ── Seed ───────────────────────────────────────────────────────────────────
db.exercises.deleteMany({})

db.exercises.insertMany([

  // PUSH — Chest
  { name: "Barbell Bench Press",     type: push, muscle_group: chest,      execution_description: "Lie on bench, lower barbell to chest, press up to full extension.", load_description: "kg on barbell" },
  { name: "Dumbbell Bench Press",    type: push, muscle_group: chest,      execution_description: "Lie on bench, press dumbbells from chest to full extension.", load_description: "kg per dumbbell" },
  { name: "Incline Bench Press",     type: push, muscle_group: chest,      execution_description: "Set bench to 30–45°, press barbell from upper chest to full extension.", load_description: "kg on barbell" },
  { name: "Cable Chest Fly",         type: push, muscle_group: chest,      execution_description: "Set cables high, arc hands together in front of chest, control the return.", load_description: "kg per side" },

  // PUSH — Shoulders
  { name: "Overhead Press",          type: push, muscle_group: shoulders,  execution_description: "Press barbell from collarbone to full overhead extension.", load_description: "kg on barbell" },
  { name: "Dumbbell Lateral Raise",  type: push, muscle_group: shoulders,  execution_description: "Raise dumbbells laterally to shoulder height, lower with control.", load_description: "kg per dumbbell" },
  { name: "Arnold Press",            type: push, muscle_group: shoulders,  execution_description: "Start with palms facing you, rotate and press overhead.", load_description: "kg per dumbbell" },

  // PUSH — Triceps
  { name: "Triceps Pushdown",        type: push, muscle_group: triceps,    execution_description: "Using cable, push bar down to full elbow extension, control the return.", load_description: "kg on cable stack" },
  { name: "Close-Grip Bench Press",  type: push, muscle_group: triceps,    execution_description: "Grip barbell shoulder-width, lower to chest, press to full extension.", load_description: "kg on barbell" },
  { name: "Overhead Triceps Extension", type: push, muscle_group: triceps, execution_description: "Hold dumbbell overhead with both hands, lower behind head, extend back up.", load_description: "kg dumbbell" },

  // PULL — Back
  { name: "Pull-Up",                 type: pull, muscle_group: back,       execution_description: "Hang from bar, pull chest to bar, lower with control.", load_description: "bodyweight + kg added" },
  { name: "Barbell Row",             type: pull, muscle_group: back,       execution_description: "Hinge at hips, pull barbell to lower chest, lower with control.", load_description: "kg on barbell" },
  { name: "Seated Cable Row",        type: pull, muscle_group: back,       execution_description: "Sit upright, pull handle to abdomen, squeeze shoulder blades.", load_description: "kg on cable stack" },
  { name: "Lat Pulldown",            type: pull, muscle_group: back,       execution_description: "Pull bar to upper chest, control the return to full arm extension.", load_description: "kg on cable stack" },

  // PULL — Biceps
  { name: "Barbell Curl",            type: pull, muscle_group: biceps,     execution_description: "Curl barbell from full extension to chin height, lower with control.", load_description: "kg on barbell" },
  { name: "Dumbbell Hammer Curl",    type: pull, muscle_group: biceps,     execution_description: "Neutral grip, curl dumbbells alternately to shoulder height.", load_description: "kg per dumbbell" },
  { name: "Incline Dumbbell Curl",   type: pull, muscle_group: biceps,     execution_description: "Lie on incline bench, curl dumbbells to full contraction from a stretched start.", load_description: "kg per dumbbell" },

  // LEGS — Quadriceps
  { name: "Barbell Squat",           type: legs, muscle_group: quadriceps, execution_description: "Bar on upper back, squat to parallel or below, drive through heels to stand.", load_description: "kg on barbell" },
  { name: "Leg Press",               type: legs, muscle_group: quadriceps, execution_description: "Press platform to full extension, lower until knees reach 90°.", load_description: "kg on machine" },
  { name: "Leg Extension",           type: legs, muscle_group: quadriceps, execution_description: "Extend legs to full lockout, lower with control.", load_description: "kg on machine" },

  // LEGS — Hamstrings
  { name: "Romanian Deadlift",       type: legs, muscle_group: hamstrings, execution_description: "Hinge at hips with soft knees, lower bar along legs, drive hips forward to stand.", load_description: "kg on barbell" },
  { name: "Lying Leg Curl",          type: legs, muscle_group: hamstrings, execution_description: "Curl heels toward glutes, lower with control.", load_description: "kg on machine" },
  { name: "Seated Leg Curl",         type: legs, muscle_group: hamstrings, execution_description: "Curl legs to full flexion under the pad, lower with control.", load_description: "kg on machine" },

  // LEGS — Glutes
  { name: "Hip Thrust",              type: legs, muscle_group: glutes,     execution_description: "Upper back on bench, drive hips up with bar on lap to full hip extension.", load_description: "kg on barbell" },
  { name: "Bulgarian Split Squat",   type: legs, muscle_group: glutes,     execution_description: "Rear foot elevated, lower back knee toward floor, drive through front heel.", load_description: "kg per dumbbell" },

  // LEGS — Calves
  { name: "Standing Calf Raise",     type: legs, muscle_group: calves,     execution_description: "Rise onto toes to full extension, lower heel below platform for full stretch.", load_description: "kg on machine" },
  { name: "Seated Calf Raise",       type: legs, muscle_group: calves,     execution_description: "Pad on knees, raise heels to full extension, lower for full stretch.", load_description: "kg on machine" }

])

print("Seeded " + db.exercises.countDocuments() + " exercises.")