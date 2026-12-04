# ADR 002 - Gmail scopes

Date: 2026-12-04
Status: accepted

## Context
Inbox must read mail, change labels (archive, read, star), trash and send.
Google classifies every scope that grants access to mail content as
**restricted**. Before a public launch, an app using a restricted scope needs
Google's app verification and a yearly CASA security assessment by an
approved assessor (paid). Until then the app stays in "Testing" mode:
at most 100 test users, and refresh tokens expire after 7 days.

## Decision
- Request `gmail.modify` only: read, labels, trash, send, drafts.
- Do not request `https://mail.google.com/` (full access, includes permanent
  delete and IMAP): Inbox never hard-deletes, so we don't need it.
- Do not add `gmail.metadata` or `gmail.readonly` on top: `gmail.modify`
  already covers them, and fewer scopes means a simpler consent screen and review.
- Development and private use: stay in Testing mode, add users by hand.
- Public launch: budget the verification + CASA assessment, and plan several
  weeks of review before the launch date.
- Keep all provider logic behind a trait in `mail-core`, so a JMAP provider
  (Fastmail, Stalwart) or IMAP can be added without touching the sync engine.
- Inbox is a client, not a mail provider. Gmail stays supported because that is
  where users are; JMAP and IMAP reduce the dependency on Google.

## Rejected alternative: running our own mail service
- Deliverability is the real cost: port 25 blocked by most clouds, IP reputation
  built over weeks, SPF/DKIM/DMARC/rDNS, and one abuse incident can get the IP
  blacklisted by Gmail/Outlook.
- Being a provider means storage, backups, anti-spam, abuse handling, GDPR and
  24/7 uptime: a different business.
- Users would have to change their address. Nobody leaves their existing
  address to try a new client: this kills adoption before any technical issue.
- Personal use only: a self-hosted Stalwart on a custom domain serves as the
  JMAP test provider during development.

## Consequences
- (+) Smallest scope that covers every planned feature.
- (+) No blocker for development: Testing mode is enough to build everything.
- (-) In Testing mode, users must log in again every week (token expiry).
- (-) Public launch is gated by Google's review and a recurring yearly cost.
- (-) A provider abstraction adds work now, for a benefit that comes later.
- (-) Gmail users, likely the majority, still depend on Google's rules.
