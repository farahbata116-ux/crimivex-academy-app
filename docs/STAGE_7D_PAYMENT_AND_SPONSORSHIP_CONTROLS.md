# Stage 7D — Payments, Financial Aid and Sponsorship Award Controls

Status: **BLOCKED — no payment provider or verified payment callback is configured. Sponsorship review exists as a partial backend workflow, not a complete payment/award system.**

## Verified current behaviour and limits

- `EnrollmentCheckoutModal.tsx` explicitly says checkout is not enabled and warns users not to send money using older payment details. Preserve this warning until a provider is integrated and tested.
- `api/sponsorship.ts` accepts a financial-assistance application and writes it to Neon when `DATABASE_URL` exists. A promo code is not an approval.
- `api/admin/applications.ts` requires the configured administrator cookie to list/update applications and award a campaign slot.
- The award insert, application status update and audit-log insert are separate database calls in the inspected handler. They are not demonstrated as one atomic transaction; a partial failure could leave inconsistent records.
- The current handler allows an award attempt after checking requested status, but the workflow must also verify the prior status and eligibility decision in a transaction.
- No payment provider callback, webhook signature validation, payment ledger, reconciliation job, refund flow or payment-to-enrolment integration was confirmed.
- The database schema constrains campaign slots to 1–10 and has a unique application award, but concurrency and rollback behaviour have not been tested.

## Non-negotiable business rules

- Standard listed course tuition: KSh 3,000.
- Optional certificate fee: KSh 2,000.
- No payment is considered complete based only on a screenshot, typed transaction reference, client-side success, or applicant statement.
- No course unlock or certificate issuance until payment or approved financial assistance is confirmed by trusted server-side records.
- CRIMIDEC26 campaign: at most 10 approved awards.
- Keep the three earlier Moodle learners separate from the ten new campaign awards; do not merge or recount them as campaign awards.
- The campaign code is an application reference only, not an entitlement.
- Financial status selection does not automatically waive fees.
- Keep the existing free learner-profile concept separate from tuition and certificate pricing.

## Required payment lifecycle

1. Create a pending payment order on the server with a unique internal order ID, learner, course, amount, currency and purpose.
2. Initiate checkout only through a configured provider using server-side credentials stored in the host secret manager.
3. Accept provider notifications only after validating the provider's signature/authentication and matching order ID, amount, currency, merchant/account and expected status.
4. Protect callbacks against replay and duplicate processing with provider event IDs/idempotency keys and unique database constraints.
5. Record immutable payment events and reconcile provider transactions before granting paid access.
6. Issue refunds/chargeback adjustments through authorized workflows and update enrolment access according to documented policy.
7. Never collect or store raw card details in CRIMIVEX.

## Required sponsorship award transaction

The following must succeed or fail together in a single database transaction:
- lock and validate the application row;
- verify it is eligible and approved by an authorized reviewer;
- verify it has no existing award;
- reserve the lowest available slot 1–10 under a concurrency-safe lock/constraint;
- insert the award with actor and campaign code;
- update application status and award metadata;
- append the audit event.

If any step fails, roll back the entire transaction. Return a conflict when all ten slots are taken or the application already has an award. Test two concurrent requests attempting to claim the final slot; exactly one may succeed.

## Acceptance tests

- A typed payment reference or uploaded screenshot cannot mark an order paid.
- Invalid provider signature, wrong amount/currency, wrong order or replayed event is rejected.
- Duplicate valid callbacks do not create duplicate payment, enrolment or receipt records.
- No payment secret appears in source code, client bundles, logs or Git history.
- A payment outage does not silently grant free access.
- A pending aid request does not unlock a course.
- Only authorized reviewers can approve aid or award campaign slots.
- The three Moodle learners are represented separately from the ten campaign places.
- Ten-slot limit holds under concurrent award requests; no eleventh award can be created.
- Award, application status and audit log remain consistent after simulated database errors.
- Refund/reversal events are auditable and update access according to policy.

## Release decision

Keep checkout disabled and existing warnings visible. Do not publish payment instructions or claim the CRIMIDEC26 award process is fully operational until provider verification, transaction atomicity and concurrency tests pass. Keep PR #6 draft and production unchanged.
