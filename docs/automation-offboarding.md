# Client separation and offboarding acceptance test

Before quoting portability, agree the export scope and acceptance criteria in writing. Run the following test for each release and again against a representative synthetic client in an isolated staging installation before offering a handover.

1. Provision only from reviewed application code and empty migrations parameterised for that client. Do not clone an Abuja installation, its database, seeds, reports, mailbox, keys, backups or file volumes. The existing Abuja bootstrap, OTP users, domain and mailbox allowlist are internal only. A client requires a separate database and least-privilege role, private file store, independent identities, mailbox permissions, encryption keys and backups.
2. Create two fictional clients with overlapping IDs. Include multilingual records, notes, commas, formulas, eligible and excluded messages, binary attachments, an internal report and fake credentials. Export only approved content belonging to one client. Reject unsafe paths and orphan references.
3. Read JSON and CSV back, verify counts, foreign keys, Unicode, dates, spreadsheet escaping and unchanged SHA-256 hashes of original files. Confirm the other client's data, excluded communications, internal reports and secrets are absent. Check an independent recipient can use the package. Record discrepancies and block release until corrected.
4. Before signing, fill in the contract fields below. At termination freeze writes, produce the agreed export, verify a restore, transfer through an authenticated encrypted channel and obtain receipt. Revoke sessions, user access, support accounts, tokens, mailbox grants, integrations and download links. Rotate credentials and verify denial.
5. Follow the agreed retention schedule for live records, files, temporary exports, logs and backups. Document approved exceptions and record deletion dates, backup expiry and evidence of removal. Never silently choose a retention period.

| Contract item | Required agreement |
|---|---|
| Authorised recipient and export eligibility | Named recipient, records, notes, eligible communications and attachments |
| Access cutoff and acceptance | Date, timezone, transfer method and acceptance deadline |
| Retention and deletion | Period after termination, live deletion date, export expiry, backup expiry and responsible party |
| Source rights | Excluded unless explicitly licensed in the offer |
| Self-hosting | Excluded unless the offer specifies deliverables, deployment, training and support |

Run `node --test tests/automation-offboarding.test.js` for an offline rehearsal of the proposed formats with fictional input. This fixture is separate from any CRM implementation. It does not verify production extraction, attachment storage, mailbox consent, deployment separation or a client restore. No readiness or portability commitment follows from that test alone.
