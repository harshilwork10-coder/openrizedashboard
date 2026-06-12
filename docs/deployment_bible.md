# Deployment Bible - Infrastructure, Release Management, Monitoring, Security and Incident Response Edition

## Deployment Mission

### Purpose
Provide a standardized deployment process across all Openrize projects.

### Goals
* **Reliable releases**: Ensure each deployment is fully vetted and stable.
* **Minimal downtime**: Strive for zero-downtime deployments using modern hosting providers.
* **Consistent environments**: Align Development, Staging, and Production environments.
* **Rapid recovery from incidents**: Minimize time-to-resolution for production issues.

> [!IMPORTANT]
> **Rule**: No deployment without QA approval and backup verification.

---

## Hosting Standards

### Primary Hosting
* **Vercel** (Primary serverless platform for Next.js frontend and API routes)

### Alternative Hosting
* AWS
* Azure
* DigitalOcean

### Requirements
* Production environment
* Staging environment
* Development environment
* Environment variables secured

---

## Domain Management

### Domain Registrar
* **Preferred**: Cloudflare

### Requirements
* Domain inventory maintained
* Auto-renew enabled
* DNS documented
* Ownership documented

### Examples
* `openrize.com`
* `reviewmanagment.app`
* `matrixvisas007.com`

---

## DNS Standards

### Managed Through
* Cloudflare

### Required Records
* **A Records**: Point root domains to host IPs
* **CNAME Records**: Manage subdomains and aliases
* **MX Records**: Route inbound emails
* **TXT Records**: Used for SPF, DKIM, DMARC, and site ownership verifications

### Verify
* Website accessibility
* Email deliverability and security alignment
* Analytics integrations (verification tokens)

---

## SSL & Security

### Requirements
* SSL enabled on all domains
* HTTPS redirect enforced
* Security headers configured (HSTS, Content Security Policy, X-Frame-Options, X-Content-Type-Options)
* Spam protection enabled (e.g., Honeypots, CAPTCHA, or Cloudflare Turnstile)

### Target
* **A+ SSL configuration** where possible.

---

## Environment Management

### Required Environments
1. **Development**: Local development and branch previews.
2. **Staging**: Complete replica of production for final testing.
3. **Production**: Live user-facing system.

### Rules
* **No direct production testing**: All features must be tested in Development and Staging first.
* **Staging approval before release**: QA and Stakeholders must sign off on Staging before deploying to Production.
* **Environment variables separated**: Ensure API keys, database secrets, and credentials do not leak across environments.

---

## Release Process

```mermaid
graph TD
    A[Step 1: Development Complete] --> B[Step 2: QA Signoff]
    B --> C[Step 3: Stakeholder Approval]
    C --> D[Step 4: Production Deployment]
    D --> E[Step 5: Monitoring Verification]
    E --> F[Step 6: Post-Deployment Review]
```

* **Step 1: Development Complete** - Code is fully reviewed, merged into the release branch, and automated checks pass.
* **Step 2: QA Signoff** - Visual, responsive, and functional tests are verified on the Staging environment.
* **Step 3: Stakeholder Approval** - Client/Product Owner approves the release.
* **Step 4: Production Deployment** - Deployment is pushed to production branch and deployed via Vercel / Cloudflare / cloud hosting.
* **Step 5: Monitoring Verification** - Live checks on application performance, error logs, and key conversion metrics.
* **Step 6: Post-Deployment Review** - Incident and performance retrospective to optimize future releases.

---

## Monitoring Standards

### Required Tools
* **Google Analytics 4**: Page views, scroll depth, and custom conversion events
* **Microsoft Clarity**: Heatmaps, session recordings, and frustration tracking (rage clicks)
* **Uptime Monitoring**: Continuous uptime testing and notification alerts (e.g., UptimeRobot, Pingdom)

### Track
* **Uptime**: Site availability percentage (Target: 99.9%+)
* **Errors**: Server-side error logs and client-side JavaScript console errors
* **Traffic**: Session volumes, geographic distributions, and source attribution
* **Conversions**: Primary CTAs, Calendly scheduler bookings, and lead forms completed
* **Performance**: Core Web Vitals (LCP, FID, CLS) and Page Load Speed (Target: < 2.5s)

---

## Backup Strategy

### Backup Frequencies
* **Daily Backups**: Automated snapshots of the database and runtime assets.
* **Weekly Backups**: Offline or cold storage retention of database backups.
* **Monthly Backups**: Full archival backups including source code, database, and asset libraries.

### Backup Verification
* **Monthly restore test**: Actively restore database snapshots to a staging environment to verify backup integrity.

### Store
* Source code (GitHub repository version control)
* Database (Encrypted snapshots and transaction logs)
* Assets (Media files, user uploads, templates)
* Configuration (Environment variable manifests, infrastructure-as-code files)

---

## Rollback Strategy

### Triggers
* Critical bug discovered in production
* Revenue-impacting checkout or booking issue
* Security incident or credential exposure

### Process
1. **Pause release**: Stop any active automated pipelines.
2. **Restore previous version**: Deploy the last known stable build (e.g., instant rollback in Vercel).
3. **Verify functionality**: Check that the live site is operational and the critical issue is resolved.
4. **Notify stakeholders**: Inform operations, support, and clients about the incident and resolution status.

---

## Incident Response Plan

### Severity Levels
* **P1 - Critical**: Website Down, Checkout Broken, or major data leakage.
* **P2 - Major**: Core Functionality Broken (e.g., contact forms failing, Calendly frame missing, key navigation broken).
* **P3 - Minor**: Non-critical visual bugs, minor layout adjustments, or content typos.

### Response Targets
* **P1**: Immediate response (24/7 escalation to lead engineer)
* **P2**: Same Day resolution
* **P3**: Scheduled for the Next Sprint

---

## Deployment Checklist

### Before Launch
- [ ] **QA Approved**: Verified responsiveness, forms validation, cross-browser compatibility, and accessibility.
- [ ] **Analytics Verified**: GA4 and Microsoft Clarity trackers active and logging custom events.
- [ ] **CRM Verified**: Form submissions correctly sync to HubSpot pipelines.
- [ ] **SSL Active**: SSL certificate verified and HTTPS redirect enforced.
- [ ] **DNS Verified**: Correct A, CNAME, MX, and TXT records configured in Cloudflare.
- [ ] **Forms Tested**: Form submissions to Web3Forms and HubSpot succeed.
- [ ] **Calendly Tested**: Inline Calendly scheduling widget loads and schedules properly.
- [ ] **Backups Verified**: Successful backup verified before deployment.

### After Launch
- [ ] **Monitor Errors**: Review browser console and server-side logs for runtime errors.
- [ ] **Verify Tracking**: Check GA4 real-time debug view to confirm click/page views are firing.
- [ ] **Verify Leads**: Confirm test leads flow into CRM pipelines and trigger auto-responder emails.
- [ ] **Verify Performance**: Test using PageSpeed Insights to verify load times under 2.5 seconds.

---

## Definition of Done
* [ ] **Deployment Successful**: Production branch is deployed with zero errors.
* [ ] **Monitoring Active**: Analytics, heatmaps, and uptime checkers are listening.
* [ ] **Backups Verified**: Automations for backups are active and verified.
* [ ] **Analytics Working**: Real-time validation of GA4 custom conversion events.
* [ ] **Lead Routing Verified**: Form and scheduler submissions route to correct sales pipelines.
* [ ] **No Critical Issues Found**: Zero P1 or P2 issues detected post-launch.
* [ ] **Stakeholder Signoff Complete**: Executive/client signoff documented.
