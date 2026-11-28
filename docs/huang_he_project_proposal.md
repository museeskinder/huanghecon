# Project Proposal
## Landing Website & Content Management System

**Huang He Construction and Trade**

**Prepared for:** Engineer Abel Mesfin Gebre, General Manager
**Prepared by:** Muse Eskinder

---

# 1. Executive Summary

Huang He Construction and Trade has built a strong 14-year reputation across building, road, bridge, and earthwork projects in Ethiopia. Today, that reputation lives mostly in word of mouth and printed materials. This proposal outlines the development of a modern company website with a self-service content panel, so that the company can present its work professionally online, reach new clients, and keep project content current without needing a developer.

**What is being delivered:**

- A professional, fast-loading public website that showcases your top projects, services, and client relationships.
- A private admin panel where your staff can add, edit, and reorder projects at any time, including uploading photos, and the website updates automatically.

**Proposed timeline:** 7 weeks from content handover to launch.

**Recommended approach:** Phase 1 website goes live in 3 weeks; the admin panel follows in Phase 2 without disrupting the live site.

# 2. Understanding of the Business

From the company profile:

- **Founded:** 12 October 2011 E.C · Addis Ababa (Yeka Sub-city, Woreda 02).
- **Core work:** Building construction, road & bridge works, excavation & earthwork, structural support & shoring, equipment rental, and construction trading.
- **Clients served:** Public institutions, private developers, contractors, consultants, and organizations.

## 2.1 Objectives

| No. | Objective | Success Measure |
|---|---|---|
| 1 | Establish a credible online presence | Site ranks for "construction company Addis Ababa" within 8 weeks of launch. |
| 2 | Showcase flagship work | Top 3 projects visible on homepage; each with photo, location, description. |
| 3 | Explain capabilities clearly | All 6 service categories described with photos and detailed lists. |
| 4 | Generate inquiries | Contact actions (WhatsApp message, email, LinkedIn) measurable via analytics. |
| 5 | Enable self-service updates | Staff can add a new project including photo in under 10 minutes. |

# 3. Scope

## 3.1 Public Website (Single Scrolling Page)

- **Hero section:** Company name, tagline, and two call-to-action buttons, one of them takes to WhatsApp Business account for messages.
- **Top 3 Featured Projects:** Photo, name, location, year, short description; click opens full details.
- **Services:** 6 categories, each with photo, description, and full item list.
- **Our Commitment:** The 7 core values from the company profile.
- **Client Logos:** Strip of previous clients (China Jiangsu, EEC, CCCC…).
- **Testimonials:** Quotes from past clients and workers with their work roles and.
- **Contact Section:** Phone, email, LinkedIn.
- **Footer:** Address, phone, copyright, LinkedIn, registration details.
- **Navigation Bar:** Logo, Projects, Services, About, Contact, LinkedIn.
- **Mobile-friendly design.**
- **Search engine setup:** Metadata, sitemap, structured data, makes it appear on Google search.

# 4. What Is the Need for This Landing Page?

## 4.1 Typical Scenario of a Visitor

A visitor lands on the site and immediately sees who you are, the tagline "Building the Future, Restoring the Past," and your top three completed projects.

As they scroll, they see your services with photos, your core values, client logos, testimonials, and finally how to reach you: phone, email, or LinkedIn.

The page loads fast, works on any phone, and is designed so a visitor can find what they need within 30 seconds.

# 5. How the Admin Panel Works

Your staff logs in to a private page (`hunagheconstruction.com/admin`) with an email and password.

They see a list of projects. To add a new one, they click "New Project," fill in a short form, drop in a photo, and click Save.

The website updates automatically.

No coding, no calls to a developer, no delays.

# 6. How Data Is Stored

All content, images, and project data, testimonials data are stored on chosen hosting platform with modern database management.

# 7. What We Need From Huang He

This is the most important section. The website cannot launch without the content below. The faster this is provided, the faster we launch.

1. Company logo.
2. Several project and site photos.
3. Project names with detail scope description.
4. Several testimonials from past clients.

# 8. Where It Is Hosted and What Is the Expense?

The site is planned to be hosted on Cloudflare cloud infrastructure that consists of:

| Service | Description |
|---|---|
| **Cloudflare Registrar** | Purchase and register a domain name `hunagheconstruction.com` for $10.46 per year renewal plan. |
| **Cloudflare Pages** | Host the frontend page. |
| **Cloudflare Workers** | For hosting the backend with 100,000 requests/day · 10 ms CPU/request, which is more than enough for everyday users checking the site. |
| **Cloudflare D1 (SQLite)** | Database option with 5m read / day. |
| **Neon DB** | Another database provider host with free Postgres DB. Setup and large database access. |
| **Cloudflare R2 (or Images)** | For storing company project images persistently. |

# 9. Development

For this project and agentic AI development of Claude Pro plan ($20/month), 4000 ETB budget. This monthly subscription is required as a project starter from the company.

# 10. Add-On Features

These features are not part of the website making; they are recommended internal daily business tools to be developed later.

## 10.1 Proforma Invoice Maker

Staff enter line items (description, quantity, unit price) and the system calculates subtotal, VAT, and total automatically.

It generates a branded PDF with the company stamp and the authorized signer's signature, assigns sequential reference number (e.g., HHC-PRO/021/2018), and saves it to a searchable archive.

Staff can filter past proformas by date, client, or reference number and download them at any time.

## 10.2 Letter Preparation

Staff compose official letters in the browser; the system exports each as a PDF with the company letterhead, stamp, authorized signature, and a sequential reference number (e.g., HHC-LTR/001/2018).

Letters are stored in the same searchable archive, filterable and retrievable on demand.

## 10.3 Access & Accountability

Both tools are restricted to authenticated staff.

Each document is signed by a named user, not a shared credential, and every creation, view, and void is recorded in an audit log.

Documents cannot be deleted, only voided with a reason on record.

Public visitors have no access.
