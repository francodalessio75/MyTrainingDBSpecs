# Training DB — Structure Description

## Session

| Field | Type | Notes |
|---|---|---|
| User ID | String | Reference to the authenticated user — for JWT-based data isolation |
| Date | Date | |
| Name | String | |
| Workout Units | Array of Workout Unit | Zero or more |
| Total Load Description | String | User-written text |
| Notes | String | |
| Created At | DateTime | Set automatically on creation |
| Updated At | DateTime | Updated automatically on every modification |

> `Total Load` (Session) is computed on the frontend at read/render time as the sum of all Workout Unit total loads. Never stored and never returned by the API.

---

## Workout Unit

| Field | Type | Notes |
|---|---|---|
| Type | Reference → Training Type (`training-types`) | e.g. PUSH, PULL, LEGS, MIXED — may differ from individual exercises |
| Executed Sets | Array of Executed Set | Zero or more |
| Total Load Description | String | User-written text |
| Notes | String | |

> `Total Load` (Workout Unit) is computed on the frontend at read/render time as the sum of all Executed Set total loads. Never stored and never returned by the API.

---

## Executed Set

| Field | Type | Notes |
|---|---|---|
| Exercise | Reference → Exercise | |
| Load | Number | Raw load value |
| Load Description | String | Describes execution variations, e.g. "80kg barbell, paused at bottom" |
| Repetitions | Number | |
| Notes | String | |

> `Total Load` (Executed Set) is computed on the frontend at read/render time as `Load × Repetitions`. Never stored and never returned by the API.

---

## Exercise (catalog)

| Field | Type | Notes |
|---|---|---|
| Name | String | |
| Type | Reference → Training Type (`training-types`) | e.g. PUSH, PULL, LEGS |
| Muscle Group | Reference → Muscle Group (`muscle-groups`) | e.g. "Chest", "Hamstrings" |
| Execution Description | String | How to perform the exercise |
| Load Description | String | Describes how to evaluate a single unit of load, e.g. "kg on barbell" |
| Notes | String | |

---

## Training Type (catalog) — collection: `training-types`

| Field | Type | Notes |
|---|---|---|
| Name | String | e.g. `PUSH`, `PULL`, `LEGS`, `MIXED` |
| Description | String | e.g. "Circuit for general total body strength" |

> New training types can be added at any time by inserting a new document. No schema or code changes required.

---

## Muscle Group (catalog) — collection: `muscle-groups`

| Field | Type | Notes |
|---|---|---|
| Name | String | e.g. `Chest`, `Hamstrings`, `Quadriceps`, `Back` |
| Description | String | Optional description of the muscle group |

> New muscle groups can be added at any time by inserting a new document. No schema or code changes required.
> Managed the same way as Training Types: user-editable, no hardcoded values.

---

## Computed Load Rules (calculated on frontend read/render, never stored)

- **Executed Set → total load** = `Load × Repetitions`
- **Workout Unit → total load** = `sum of all Executed Set total loads`
- **Session → total load** = `sum of all Workout Unit total loads`

---

## Catalog Collections Summary

| Collection | Purpose | Editable |
|---|---|---|
| `training-types` | Training type labels (PUSH, PULL, LEGS, MIXED, …) | ✅ User-editable |
| `muscle-groups` | Muscle group catalog (Chest, Hamstrings, …) | ✅ User-editable |
| `exercises` | Exercise library, references both catalogs above | ✅ User-editable |
