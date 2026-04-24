# Security Notes

This project follows the requested stack: Next.js 14 App Router.

Verification passed:

- `npm run lint`
- `npm run typecheck`
- `npm run build`

Audit status:

- `next-intl` was upgraded to 4.9.1 to remediate its open redirect advisory.
- Transitive `glob` was overridden to 13.x.
- Remaining `npm audit --audit-level=moderate` advisories are tied to the Next.js 14 line and nested PostCSS dependency. npm recommends upgrading to Next.js 16.2.4, which is a breaking stack change relative to the explicit Next.js 14 requirement.

Production options:

1. Keep Next.js 14 for requirement compliance, deploy behind hardened CDN/WAF controls, restrict image remote hosts, and monitor Next.js security updates.
2. If zero known npm audit advisories is mandatory, schedule a migration to Next.js 16 and update lint/tooling accordingly.
