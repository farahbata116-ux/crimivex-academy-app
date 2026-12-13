# CRIMIVEX Academy — Data Handling Notice (Draft)

**Status:** Draft; requires founder/legal review before being treated as a complete privacy policy.  
**Applies to:** The sponsorship/financial-assistance application endpoint in the current prototype.

## Data fields designed for the application form (intake currently paused)

If intake is explicitly re-enabled after privacy approval, the browser would send these fields to `POST /api/sponsorship`:
- Full name
- Email address
- Optional phone number
- Selected financial-status/assistance category
- Optional promotional code
- Applicant consent flag

The form does not submit a National ID number or upload supporting documents. Supporting-document fields are currently sent as null.

## Storage and access

When `CRIMIVEX_APPLICATION_INTAKE_ENABLED=true`, `DATABASE_URL` is configured and the endpoint successfully processes a submission, the service writes application data to `public.sponsorship_applications` and a related event to `public.application_audit_log`. The protected `GET /api/admin/applications` route is designed to return application records and award records to an authenticated administrator. The current Admin Dashboard UI is not connected to that route and must not be described as a functioning application-review console.

## Purpose

The intended purpose is to receive, review and follow up on sponsorship or financial-assistance requests. No new applications are currently accepted. The promotional code is recorded as application context; it is not proof of eligibility or an award.

## Sensitive information and minimisation

The selected assistance category may reveal sensitive personal circumstances. The form must not request or accept medical records, identity documents, death certificates or other supporting documents until a secure and justified process is designed and disclosed. Do not place sensitive details in free-text fields.

## Retention, rights and contact

A specific retention schedule, full data-controller details, lawful-basis analysis, data-subject request process, processor/subprocessor disclosure and incident-notification procedure have not yet been approved and published. The project contact currently displayed by the prototype is `farahbata116@gmail.com`; the contact channel and response process require confirmation.

## Current intake status

The form is read-only and its submit control is disabled. The API returns HTTP 503 unless the explicit environment flag `CRIMIVEX_APPLICATION_INTAKE_ENABLED=true` is set. This flag must remain unset until the release gate below is satisfied.

## Release gate

This draft is not a complete privacy policy and does not establish legal compliance. Before accepting public applications, the project owner must approve and publish:
- The data controller's full legal identity and contact details.
- The lawful basis for each field, including the assistance category.
- The exact retention periods and deletion process.
- The data-subject rights and request process.
- Hosting/processor locations and relevant service providers.
- Security controls, access roles and breach-response procedure.
- A consent mechanism that is separate, specific, informed and recorded.

Until those items are approved, public application intake should be treated as a release blocker. Do not collect unnecessary personal or sensitive information.
