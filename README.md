# Watch Website Admin

Separate admin panel for **ISHMAEL ACCESSORIES** (watch storefront). Manages products, orders, brands, categories, and reviews via the same Supabase backend.

## Setup

```bash
npm install
cp .env.example .env.local
# Fill in Supabase keys (same project as the storefront)
npm run dev
```

Runs at **http://localhost:3001** (storefront runs on 3000).

## Environment

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-me
NEXT_PUBLIC_STOREFRONT_URL=http://localhost:3000
```

## Admin access

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local`, then sign in at `/login`. No Supabase user or `profiles.is_admin` row is required.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Dashboard |
| `/login` | Admin sign-in |
| `/products` | Product list & toggles |
| `/orders` | Order management |
| `/brands` | Brand list |
| `/categories` | Category list |
| `/reviews` | Approve / reject reviews |
