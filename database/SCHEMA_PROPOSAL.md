# PostgreSQL schema and attachment foundation — Phase 3.2E

Migration 001 defines the four submission tables. Additive migration 002 defines optional attachment metadata; both are recorded as applied in the disposable local integration database.

Use four submission tables: `contact_enquiries`, `get_involved_enquiries`, `membership_applications`, `partnership_enquiries`. Each has `id UUID PRIMARY KEY DEFAULT gen_random_uuid()`, `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`, `updated_at TIMESTAMPTZ NOT NULL DEFAULT now()`, and `status TEXT NOT NULL DEFAULT 'received'` with an approved status check. Store each endpoint's documented form fields in typed columns; optional values nullable. Keep consent records as explicit boolean plus `*_consented_at TIMESTAMPTZ` and `privacy_notice_version TEXT`; declaration and guardian consent get equivalent fields only on forms that expose them. No invented consent fields for Partnership beyond its privacy consent.

Each table has its corresponding name, email, and phone fields plus `name_normalized TEXT`, `email_normalized TEXT`, and `mobile_normalized TEXT`. Contact uses `name`; General Get Involved uses `name`; Membership uses `fullName`; Partnership uses `contactPerson` and its existing `phone` field. Names trim, collapse whitespace and case-fold; emails trim and lowercase. Current phone validation accepts 7–15 digits with optional common punctuation/leading plus, then removes punctuation while preserving leading plus. International country-code normalization remains pending. All three identity fields are required for live submissions. Contact additionally requires country, preferred language, subject and privacy consent. Preserve approved Get Involved required fields and under-18 guardian consent. Membership and Partnership non-identity requiredness remain open decisions; privacy consent is enforced by the API. Privacy notice version is nullable pending an approved version value.

Race-safe scoped uniqueness: one composite unique index per table on `(name_normalized, email_normalized, mobile_normalized)`. All three identity columns are NOT NULL in all four tables. Separate tables scope uniqueness by form type while allowing reuse across types. No separate email or mobile unique constraints. Catch PostgreSQL unique-violation SQLSTATE `23505` only for the named composite index and map that exact all-three match to HTTP 409 `DUPLICATE_SUBMISSION`. If any value differs, allow insertion. Application pre-checks may improve messages but are not the concurrency guarantee.

Migration `002_submission_attachments` adds `contact_enquiry_attachments` and `partnership_enquiry_attachments`, each with a unique submission foreign key, UUID storage key, extension, verified MIME type, byte size, SHA-256 and scan status. Each table permits one file per submission, checks the 10 MiB maximum and records `quarantined`, `scanned` or `blocked`. The metadata insert and form insert use one transaction. No attachment tables or file storage are added to the other form types. Local files use generated UUID names in private quarantine storage outside public assets. Scanner availability was not found; no file is marked scanned. Retention is pending and successful files are not automatically removed.

## Open decisions

- Membership and Partnership non-identity required fields.
- Phone canonicalization/country-code policy and treatment of invalid numbers.
- Malware scanner availability and retention policy.
- Status lifecycle and consent notice versioning.
