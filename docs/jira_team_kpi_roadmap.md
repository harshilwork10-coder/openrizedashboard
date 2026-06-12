# Jira Structure, Team Management, KPI Dashboard and 90-Day Execution Roadmap

## Project Management Mission

### Purpose
Create a repeatable execution framework for all Openrize projects.

### Goals
* **Clear ownership**: Every task has a designated owner responsible for delivery.
* **Predictable delivery**: Sprints and tasks have estimated efforts and clear timelines.
* **Visibility into progress**: Real-time status updates via structured dashboard KPIs.
* **Faster project completion**: Standardized workflows and templates reduce project overhead.

> [!IMPORTANT]
> **Rule**: Every task must have an owner, deadline, and acceptance criteria.

---

## Jira Project Structure

### Projects
* **OPEN**: Openrize Core Marketing Platform
* **RM**: ReviewManagement SaaS Platform
* **FPOS**: Foodies POS Systems
* **AIMS**: AI Marketing Studio Platform
* **MV**: Matrix Visa Portal
* **GB**: GlobalBridge Logistics Automation
* **PB**: Personal Brands & Templates

### Issue Types
* **Epic**: Large bodies of work that can be broken down into stories.
* **Story**: Feature requirements written from an end-user perspective.
* **Task**: Operational, engineering, or design setup work.
* **Bug**: Functional or visual issues found in Staging or Production.
* **Improvement**: Refactoring or enhancements to existing features.

---

## Epic Structure

### Openrize Epics
* **EPIC 1**: Homepage Design & Layout Alignment
* **EPIC 2**: Services Pages Setup & Conversion Optimization
* **EPIC 3**: Industries Hub & Specific Target Pages
* **EPIC 4**: Products Catalog & Pricing Mappings
* **EPIC 5**: Case Studies Library & Dynamic Routes
* **EPIC 6**: SEO Meta Mappings & JSON-LD Schemas
* **EPIC 7**: Analytics Google Tag & Microsoft Clarity Triggers
* **EPIC 8**: CRM Lead Routing & Webhooks Setup
* **EPIC 9**: Production Deployment Pipeline & Release checks

---

## Story Template

### Every Story Must Include
1. **Business Objective**: The business value or conversion target this story satisfies.
2. **User Story**: Format: *As a [user persona], I want [action] so that [benefit].*
3. **Requirements**: Technical, design, or operational specifications.
4. **Dependencies**: External systems, data models, or preceding stories.
5. **Acceptance Criteria**: Vetted checklist of functionality to verify completion.
6. **Owner**: Assigned developer, designer, or marketer.
7. **Due Date**: Targeted completion date within the active sprint.

#### Example
* **Title**: Book Consultation Integration
* **User Story**: *As a visitor, I want to book a consultation so I can discuss my project.*
* **Acceptance Criteria**: Calendly frame loads, tracks booking conversion, and syncs info to HubSpot.

---

## Task Template

### Task Fields
* **Description**: Detailed task breakdown and goals.
* **Owner**: Individual executing the task.
* **Priority**: Priority level of the task.
* **Estimate**: Effort estimation in story points or hours.
* **Status**: Todo, In Progress, In Review, Done.

### Priority Levels
* **Critical**: Blockers affecting deployments or core checkouts.
* **High**: Crucial features or severe bugs without workarounds.
* **Medium**: Normal features, minor bugs, or design tweaks.
* **Low**: Technical debt, future considerations, or nice-to-have visual fixes.

---

## Definition of Done
- [ ] **Code Complete**: All code is reviewed, refactored, and merged.
- [ ] **QA Approved**: Verified functionality, compatibility, and responsiveness.
- [ ] **Analytics Verified**: Conversion events and tracking codes are logging properly.
- [ ] **SEO Verified**: Metadata tags, canonical tags, and JSON-LD schemas are correct.
- [ ] **Mobile Tested**: Verified usability on major iOS and Android screen widths.
- [ ] **Stakeholder Approved**: Final sign-off from project lead or client.
- [ ] **Deployed Successfully**: Released to production with zero runtime errors.

---

## Sprint Planning

### Sprint Length
* **2 Weeks** (Standard cadence for development and verification cycles)

### Sprint Process
1. **Planning**: Groom backlog, estimate tasks, and establish Sprint Goal.
2. **Development**: Feature implementation, styling, and daily stand-ups.
3. **QA**: Unit, integration, functional, and responsive validations.
4. **Review**: Stakeholder demo and feature sign-offs.
5. **Retrospective**: Identify workflow optimizations and blocker mitigations.

### Goal
* Deliver production-ready work every sprint.

---

## Team Structure

```mermaid
graph TD
    Founder[Founder / Director] --> TeamA[Team A: Openrize Core]
    Founder --> TeamB[Team B: ReviewManagement]
    Founder --> TeamC[Team C: Foodies POS]
    Founder --> TeamD[Team D: AI Marketing Studio]
    Founder --> TeamE[Team E: Matrix Visa + GlobalBridge]
    Founder --> TeamF[Team F: Templates & Support]
```

* **Team A (Openrize)**: Handles core agency homepage, services, SEO, and lead routing.
* **Team B (ReviewManagement)**: Focuses on SaaS dashboard, monitoring feeds, and AI auto-replies.
* **Team C (Foodies POS)**: Focuses on restaurant POS setups, online menus, and kitchen displays.
* **Team D (AI Marketing Studio)**: Builds copywriting automation interfaces and ad generators.
* **Team E (Matrix Visa + GlobalBridge)**: Builds immigration databases and supply chain automations.
* **Team F (Templates & Support)**: Assembly of reusable code libraries and technical support.

---

## Weekly Review Process

### Core Questions
1. **What was completed?** (Accomplishments and deliverables from the week)
2. **What is blocked?** (Technical dependencies or outstanding approvals)
3. **What is next?** (Next high-priority backlog items to execute)
4. **What is at risk?** (Potential timeline slips or capacity constraints)
5. **What support is needed?** (Resources, tools, or expert input requested)

### Meeting Length
* **30 Minutes Maximum** (Focused, high-velocity sync)

---

## KPI Dashboard

### Revenue
* **New Revenue**: Booked custom contract values.
* **MRR (Monthly Recurring Revenue)**: Recurring SaaS subscriptions (RM, AIMS) and POS support retainers.
* **Average Deal Size**: Value per signed client contract.

### Sales
* **Leads**: Total contact and demo request forms submitted.
* **Consultations**: Successful Calendly discovery calls scheduled and completed.
* **Proposals**: Sent custom proposal scopes.
* **Close Rate**: Ratio of Won deals vs Lost deals.

### Marketing
* **Traffic**: Total unique website visitors.
* **Organic Traffic**: Unpaid traffic arriving from search engines (driven by SEO keywords).
* **Conversions**: Conversion rates on forms, trials, and scheduler clicks.

### Operations
* **Sprint Velocity**: Story points delivered per 2-week cycle.
* **Deployment Success Rate**: Ratio of successful production deployments without rollbacks.
* **Bug Count**: Total unresolved bugs categorized by severity.

---

## 90-Day Execution Roadmap

```carousel
### 30 Day Plan: Foundation
* **Focus**: Openrize, ReviewManagement, Foodies POS
* **Goals**:
  - Launch critical pages (Homepage, Services, Industry hubs).
  - Improve conversions using streamlined CTA routes.
  - Generate qualified sales leads.
<!-- slide -->
### 60 Day Plan: Specialized Portals
* **Focus**: AI Marketing Studio, Matrix Visa, GlobalBridge
* **Goals**:
  - Launch targeted funnels and application portals.
  - Increase traffic using organic search optimization.
  - Generate booked consultations.
<!-- slide -->
### 90 Day Plan: Optimization & Scale
* **Focus**: Personal Brands, Template Library, Optimization
* **Goals**:
  - Build authority using client brand content.
  - Expand portfolio case studies catalog.
  - Drive compounding SEO search engine growth.
```

---

## Ownership Matrix

| Role | Primary Responsibilities |
| :--- | :--- |
| **Founder** | Strategy, Sales, and Partnerships |
| **Developers** | Technical Implementation and Backend API development |
| **Designers** | UI/UX design layouts, brand consistency, and asset creation |
| **Marketing** | SEO, Content strategy, Copywriting, and Analytics tracking |
| **QA** | Testing, browser/mobile compatibility verification, and Release Approval |

---

## Volume 1 Completion Criteria

### Requirements
* All 14 Parts Completed
* Word Documents Finalized
* Merged Master Document Created
* QA Review Completed
* Leadership Approval Completed

### Result
* **Official Openrize Enterprise Bible V4**
