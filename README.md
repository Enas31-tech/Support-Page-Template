# Support Page Template

Reusable, static support-page template for Enas31-tech projects.

## Status

Initial repository scaffold. The reusable template is being built on a feature branch; project-specific payment details and QR assets are not stored in this repository.

## Principles

- Voluntary support only; project features remain available without payment.
- No backend, database, payment API, analytics, tracking, or third-party fonts.
- Payment methods are controlled by a local configuration file.
- Disabled or incomplete payment methods are never rendered.
- Never fabricate QR codes or recipient information.
- Keep project-specific payment configuration and QR assets in each consuming project's `support/` directory.
- Use a versioned copy of the template in each project; no runtime dependency on this repository.

See the project documentation after the initial template release.
