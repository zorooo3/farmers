# FarmEazy Firestore Security Specification

## 1. Data Invariants
1. **User profiles (`users/{userId}`)**: Strict owner isolation (`ownerId == userId == request.auth.uid`). No blanket reads or list queries. `skipped` array is capped at 50 items and validated for first element type when non-empty.
2. **Buyer needs (`needs/{needId}`)**: Only verified signed-in users may create needs with `buyerUid == request.auth.uid`, `filledQty == 0`, `closed == false`, `lastOrderId == ""`, and server timestamps. Open needs (`closed == false`) or needs owned by the caller are readable; closed needs are hidden from other users. Buyers may only edit open needs they own (`quantity >= filledQty`, `crop` locked once `filledQty > 0`), or mark them `closed: true`.
3. **Atomic fill sync (`needs/{needId}` <-> `orders/{orderId}`)**: A farmer may update `filledQty`, `lastOrderId`, and `updatedAt` on an open need only in the same atomic batch/transaction that creates a matching order referencing that `needId` (`existsAfter` / `getAfter` check verifying `farmerUid`, `needId`, and `quantity` delta).
4. **Orders (`orders/{orderId}`)**: Created only by verified signed-in users with `farmerUid == request.auth.uid`, `step == 0`, and server timestamps. If the order references a cloud need (not a built-in sample `s1..s8`), the need must exist, be open, and `buyerUid` must match the need's `buyerUid`. Readable/listable strictly by `farmerUid` or matching `buyerUid`. `step` only advances `+1` at a time and locks permanently at terminal state `4` (`completed`).
5. **No shadow fields / strict IDs**: Every document enforces `hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on every update action branch, and `isValidId()` (`^[a-zA-Z0-9_-]+$`, `<= 128` chars) on all document IDs.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on User Profile**: Write `/users/alice` as `bob` with `{ ownerId: "bob", ... }` -> DENIED.
2. **Shadow Field Injection on User Profile**: Create `/users/alice` as `alice` with extra `{ isAdmin: true }` -> DENIED.
3. **Unbounded Skipped Array**: Create `/users/alice` with `skipped` containing 51 items -> DENIED.
4. **Oversized Document ID Poisoning**: Create `/needs/<150-char-id>` -> DENIED.
5. **Unverified Email Write**: Create `/needs/n100` with `email_verified: false` -> DENIED.
6. **Fake Pre-Filled Need**: Create `/needs/n100` with `filledQty: 10` -> DENIED.
7. **Buyer Hijacking Another Need**: Update `/needs/n100` (owned by `buyerA`) as `buyerB` changing `price` -> DENIED.
8. **Silent `filledQty` Inflation**: Update `/needs/n100` increasing `filledQty` without atomically creating `/orders/{lastOrderId}` -> DENIED.
9. **Closed Need Resurrection**: Update `/needs/n100` where `existing().closed == true` back to `closed: false` -> DENIED.
10. **Order `buyerUid` Spoofing**: Create `/orders/ord1` referencing `/needs/n100` with `buyerUid: "victimUid"` -> DENIED.
11. **Order Step Shortcut**: Update `/orders/ord1` jumping `step` from `0` directly to `4` -> DENIED.
12. **Terminal Order Mutation**: Update `/orders/ord1` when `existing().step == 4` -> DENIED.
