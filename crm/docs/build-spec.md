# Swartland CRM: build specification

## What it is
A private web app for Swartland Relocations staff. Sign-in required. Each department gets its own dashboard and sees only what its role needs. It works from any country in a normal browser.

## Roles
| Role | Sees | Can do |
|---|---|---|
| Sales (Philippines) | Clients, inventories, quotes, booking and payment status, whether a quote was sent, cost we pay per job | Revise quotes (locations, items, price lines), save versions, send quotes. Never sees subcontractor names or contacts. |
| Bookings | Reserved jobs, clients, inventories, subcontractor directory | Confirm bookings with clients, assign subcontractors, record job cost, schedule, move jobs through stages |
| Accounting | Client payments, subcontractor payables, margin summary | Mark payments received, mark subcontractors paid, export for bookkeeping |
| Admin | Everything | Manage users and roles, read audit log |

## Automatic sync
The online quote sends each new account, quote request and reservation to the CRM through a server function. The lead appears for Sales at once. Payments update the job stage. One database serves every department, so a change by one shows for the others instantly.

## Security (non-negotiable)
- Restrictions live in the database (row level security in `swartland-crm-schema.sql`), not only on screen. Sales cannot read the `subcontractors` or `job_costs` tables. They read a view that returns the cost amount only.
- Multi-factor sign-in for all staff, since they work remotely from anywhere.
- Every action is written to an audit log.
- Staff access is switched off from the Users screen the moment someone leaves.
- POPIA: client data is stored only for the stated purposes. Keep the data in one region and keep backups.

## Hosting recommendation
Supabase (database, sign-in, row level security, server functions) with the existing GitHub Pages or any static host for the front end. This matches the schema provided.

## Needs decisions
1. Should accounting see subcontractor names? (Assumed yes, they pay them.)
2. Should bookings see the client price? (Assumed yes, read only.)
3. Storage jobs: a storage tracker (facility, units, in and out dates, monthly billing) is not in this prototype.
4. Subcontractor cost: is it a flat price per job or does it change with the route and items?
5. Who is the Information Officer for POPIA?
