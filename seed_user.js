use training_db

// ── Generate the hash before running this script ───────────────────────────
//
//   python -c "from passlib.context import CryptContext; print(CryptContext(schemes=['bcrypt']).hash('YOUR_PASSWORD'))"
//
//   Then paste the output as the hashed_password value below.
// ───────────────────────────────────────────────────────────────────────────

db.users.deleteMany({})

db.users.insertOne({
  email:           "user@example.com",
  hashed_password: "$2b$12$gK.hQFvZMXp0wJmdUMvP9.A5.vLBMbKzFNTu.RHCnu8hGkMzslVuq",
  display_name:    "Franco",
  description:     "Personal training tracker."
})
