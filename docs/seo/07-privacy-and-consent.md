# Privacy and consent

## Implemented behavior

The localized footer opens an accessible native preferences dialog. When analytics is genuinely configured on the production domain, a non-modal prompt offers equally styled Accept all and Essential only options and a route to customize. The optional checkbox starts unchecked and analytics is off until accepted. The browser stores the choice and its timestamp under versioned key `abuja-consent-v1` for up to 180 days. This is an implementation setting. Review it with the owner and update the key if material practices change.

Basic Consent Mode applies a denied default for analytics and the three advertising signals before any GA4 or GTM script. Acceptance grants analytics storage only. Withdrawal stops application measurement, clears first-party GA4 cookies and disables the direct measurement ID. In GTM mode it refreshes the document after withdrawal to unload the container. Changes propagate across tabs through local storage. The site currently has one optional category because advertising and optional embedded media are inactive.

WhatsApp and Calendly are outbound links and no Calendly script is included in the application entry point. Contact data remains in the visitor’s email client when drafting, or is passed to the same-origin PHP form only after deliberate submission when server mode is configured. Optional Google reCAPTCHA loads at valid submission time if enabled by the backend. The host and contact recipients may still process personal data independently of analytics.

## Owner and legal review

Verify the data controller name, public contact method, mandatory business address requirements, public notice text, PHP delivery practices, provider contracts, storage and access, log and inquiry retention, international transfers and applicable privacy laws. The owner directed ABUJA to keep the existing address in the website legal notices. Keep it out of analytics payloads. Review Swiss data protection and telecommunications requirements and the GDPR where it applies. Audit the final response headers, consent paths, and third-party network traffic against the actual production build and GTM version. Verify Google’s data redaction controls and make analytics settings match the published description. [Swiss FDPIC cookie guidance](https://www.edoeb.admin.ch/en/factsheet-cookies) · [Google consent modes](https://developers.google.com/tag-platform/security/concepts/consent-mode) · [GA4 privacy controls](https://support.google.com/analytics/answer/9019185)
