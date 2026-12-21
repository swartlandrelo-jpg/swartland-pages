# Swartland CRM (prototype)

Internal CRM for Swartland Relocations: sales, bookings and accounting dashboards with role-restricted views.

**Live prototype (sample data only):** https://swartlandrelo-jpg.github.io/swartland-pages/crm/

## Contents
- `index.html` clickable prototype. Demo accounts only, data is stored in the browser.
- `database/schema.sql` PostgreSQL / Supabase schema with row level security. Sales cannot read subcontractor names; they only see the cost per job.
- `docs/build-spec.md` roles, security and decisions still needed.

## Before real use
The prototype has no real sign-in or security. Build the live version on Supabase using `database/schema.sql`, keep it in a private repository, and never put real client data in this public folder.
