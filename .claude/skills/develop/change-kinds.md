# change-kinds

Follow the section for each kind the change carries.

## Behaviour

- Watch the test fail for the right reason. A test that already passes, or fails on an import error, proves nothing.
- Cover what the change promises, plus empty, duplicate and missing input, and records already in the target state.

## Bug

- Reproduce it in a test at the level where it lives, failing for the reason the user reported.
- If it cannot be reproduced, ask for the conditions instead of fixing something nearby.

## Data

Real data is the most expensive thing to lose, so a data change is always big.

1. Agree in Shape how to get back to the current state.
2. Back up the live data before anything runs on it. No backup, no migration.
3. Make the migration safe to run twice, since a deploy can retry.
4. Rehearse on a copy of real data, comparing record counts before and after. Keep the copy out of the repo.

## External system

1. Probe the real system with a throwaway script outside the product code, and read what comes back before designing around it.
2. Save a response as a test fixture, with secrets and personal data removed, so tests do not depend on the system being up.
3. Handle what can go wrong: unreachable, slow, empty or malformed.
4. Keep credentials in environment variables, and use test accounts instead of personal ones.
5. Run it once end to end against the real system before asking for sign-off.
