CREATE TABLE contact_enquiry_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL UNIQUE REFERENCES contact_enquiries(id) ON DELETE RESTRICT,
  storage_key UUID NOT NULL UNIQUE,
  extension TEXT NOT NULL CHECK (extension IN ('pdf', 'jpg', 'jpeg', 'png', 'docx')),
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 10485760),
  sha256 CHAR(64) NOT NULL,
  scan_status TEXT NOT NULL DEFAULT 'quarantined' CHECK (scan_status IN ('quarantined', 'scanned', 'blocked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE partnership_enquiry_attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL UNIQUE REFERENCES partnership_enquiries(id) ON DELETE RESTRICT,
  storage_key UUID NOT NULL UNIQUE,
  extension TEXT NOT NULL CHECK (extension IN ('pdf', 'jpg', 'jpeg', 'png', 'docx')),
  mime_type TEXT NOT NULL,
  size_bytes BIGINT NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 10485760),
  sha256 CHAR(64) NOT NULL,
  scan_status TEXT NOT NULL DEFAULT 'quarantined' CHECK (scan_status IN ('quarantined', 'scanned', 'blocked')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
