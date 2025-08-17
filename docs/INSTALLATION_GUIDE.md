# NeoPoS Installation Guide (Standalone)
Date: 2025-08-17

## Prerequisites
- ERPNext on Frappe Cloud (v14/15)
- Node.js LTS, Docker (optional)
- MySQL 8 + Redis (or managed DB/cache)

## Frappe App (ERPNext)
1) Create a private Git repo and push this **repo root** (contains `setup.py`).
2) Frappe Cloud → site → **Apps → Install from Repository** → choose your repo → Install `neopos_app`.
3) Configure **NeoPoS Recipe** / **Promotion** doctypes; submit a test invoice to verify stock/work orders.

## Services / Frontends
```bash
docker compose -f infra/docker-compose.yml up -d
cd services/print-hub && pnpm i && pnpm dev
cd apps/admin-console && pnpm i && pnpm dev
cd apps/kds && pnpm i && pnpm dev
cd apps/pos-pwa && pnpm i && pnpm dev
```

## Next Steps
- Add items, categories, images, and promotions in Admin.
- Map printers & KDS stations (Print Hub running).
- Connect to ERPNext via tokens and warehouse/company config (in Admin).
