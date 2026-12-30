CREATE TABLE notification_outbox (
  submission_id UUID NOT NULL,
  channel TEXT NOT NULL,
  form_type TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('disabled','pending','sending','sent','failed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (submission_id, channel)
);
CREATE INDEX notification_pending ON notification_outbox(channel, created_at) WHERE status = 'pending';
