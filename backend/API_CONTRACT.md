# API contract — Phase 3.2B

Submission routes validate and persist JSON when the configured PostgreSQL schema is available. Contact and Partnership also accept the optional multipart attachments below. They return 503 when persistence is unavailable. `201` is sent only after the database confirms the insert.

## Routes and request fields

Requests without a file continue using `Content-Type: application/json`. Contact and Partnership also accept `multipart/form-data`; the file field is `attachment` for Contact and `documents` for Partnership. Other forms remain JSON-only. Consent values in JSON are booleans; multipart consent fields use the text values `true` or `false`.

| Endpoint | Fields from existing forms |
|---|---|
| `POST /api/contact-enquiries` | `name`, `email`, `mobile`, `country`, `preferredLanguage`, `subject`, `organisation`, `message`, `privacyConsent`, `updatesOptIn`; optional multipart file `attachment` |
| `POST /api/get-involved-enquiries` | `name`, `country`, `region`, `city`, `email`, `mobile`, `preferredLanguage`, `ageGroup`, `areaOfInterest`, `participationMethod`, `skillsAndExperience`, `availability`, `message`, `privacyConsent`, `declaration`, `guardianConsent` |
| `POST /api/membership-applications` | `fullName`, `dateOfBirthOrAgeGroup`, `country`, `region`, `city`, `preferredLanguage`, `email`, `mobile`, `membershipCategory`, `areaOfInterest`, `volunteerInterest`, `guardianDetails`, `privacyConsent`, `declaration` |
| `POST /api/partnership-enquiries` | `organisation`, `organisationType`, `country`, `region`, `city`, `website`, `contactPerson`, `designation`, `email`, `phone`, `partnershipArea`, `brief`, `expectedSupport`, `privacyConsent`; optional multipart file `documents` |

## Response envelope

Success after persisted commit: `201 {"data":{"id":"…","status":"received"}}`. Errors: `{"error":{"code":"…","message":"…","field":"…"}}`; `field` is included for field-specific errors. Never echo submitted values or internal errors.

| HTTP | Code | Meaning |
|---|---|---|
| 400 | `MALFORMED_REQUEST` | Invalid JSON/request framing |
| 422 | `VALIDATION_FAILED` | Field validation; safe field-specific message |
| 409 | `DUPLICATE_SUBMISSION` | Same form type has a matching normalized name, email, and mobile; safe message |
| 413 | `PAYLOAD_TOO_LARGE` | Request or attachment exceeds limit |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | Invalid/unsupported attachment content |
| 429 | `RATE_LIMITED` | Request rate exceeded |
| 500 | `INTERNAL_ERROR` | Generic safe server message |
| 503 | `PERSISTENCE_UNAVAILABLE` | Database configuration, connection, or required schema unavailable |

Normalize names by trimming, collapsing internal whitespace, and case-folding; normalize email by trimming and lowercasing. Phone validation currently allows 7–15 digits with optional common punctuation and leading `+`; normalization removes punctuation and retains a leading `+`. International country-code normalization remains pending. A duplicate is only a submission in the same form type where normalized name AND normalized email AND normalized mobile all match. Return 409 only for that exact composite match; if any value differs, allow the submission. Different form types use separate uniqueness scopes. Name, email and mobile/phone are mandatory for all live submissions. Membership uses `fullName`; Partnership uses `contactPerson` and `phone`.

## Optional attachment handling

Contact and Partnership accept one optional file up to 10 MiB. Allowed extension/MIME pairs: `.pdf` / `application/pdf`, `.jpg` and `.jpeg` / `image/jpeg`, `.png` / `image/png`, `.docx` / `application/vnd.openxmlformats-officedocument.wordprocessingml.document`. The server checks extension, declared MIME and file content; DOCX must contain a validated Office Open XML ZIP package. Client filenames are never used as storage paths. Multipart field count is capped; unsupported forms, file count, size and malformed parts receive safe 415, 413, 422 or 400 errors.

Files are written under private local quarantine storage with generated UUID names and restrictive permissions. The local scanner check found no ClamAV executable, so uploads remain inaccessible with `scan_status=quarantined`; no response claims they are safe. File metadata is committed transactionally with the matching submission. Failed validation or persistence removes the staged file. Retention and automatic deletion remain undecided; successful quarantine files are not automatically deleted. No download or public serving route exists. A 201 response with an attachment includes only `attachmentStatus: "quarantined"`, never a filesystem path.

Rate limits and international phone normalization remain open. 429 is part of the future response contract; no rate-limit middleware is configured now.
