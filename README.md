# Filipe Flooring

Responsive company website for flooring services, with a review API, admin moderation page, and a Formspree contact form.

## Stack

- **Web:** React, TypeScript, Vite, Tailwind CSS
- **API:** Node.js, Hono, TypeScript
- **Database:** DynamoDB (DynamoDB Local for development)

## Local development

Requirements: Node.js 22.12+, npm, and Docker Desktop.

1. Start DynamoDB Local on `http://localhost:8000` and create the `Reviews` table from `api/infra/table.json`.
2. Copy `api/.env.example` to `api/.env` and set local values:

   ```env
   AWS_REGION=us-east-1
   DYNAMODB_ENDPOINT=http://localhost:8000
   TABLE_NAME=Reviews
   ALLOWED_ORIGIN=http://localhost:5173
   PORT=3000
   AUTH_MODE=dev
   DEV_ADMIN_TOKEN=dev-admin-token
   ```
3. In `api/`, run `npm ci` and `npm run dev`.
4. Create `web/.env.local` with:

   ```env
   VITE_API_URL=http://localhost:3000
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   VITE_DEV_ADMIN_TOKEN=dev-admin-token
   ```

5. In `web/`, run `npm ci` and `npm run dev`.

The local admin token must match `DEV_ADMIN_TOKEN` in `api/.env`. `npm run seed` in `api/` inserts sample reviews.

## Commands

| Folder | Command | Purpose |
| --- | --- | --- |
| `web/` | `npm run build` | Type-check and build the site |
| `web/` | `npm run lint` | Run ESLint |
| `api/` | `npm run typecheck` | Check API types |
| `api/` | `npm test` | Run API tests |

## AWS deployment status

Suggested target: static web hosting with S3 and CloudFront, plus API Gateway, Lambda, and DynamoDB. The API is **not Lambda-ready yet**: `api/src/handler.ts` is only a commented adapter stub. Admin authentication is development-only and must be replaced before enabling admin moderation in production.

## Environment variables

- Keep local values in ignored `api/.env` and `web/.env.local`; commit examples only. Add `web/.env.example` to document the frontend variables.
- Set `VITE_API_URL` and `VITE_FORMSPREE_ENDPOINT` in the web build environment. `VITE_` values are public in the built site; never put secrets there. Do not ship `VITE_DEV_ADMIN_TOKEN` to production.
- In AWS, set API configuration such as `AWS_REGION`, `TABLE_NAME`, and `ALLOWED_ORIGIN` on the runtime. Omit `DYNAMODB_ENDPOINT` in AWS and grant the Lambda execution role access to the required DynamoDB table and indexes; do not configure static AWS keys.
- Keep `AUTH_MODE=dev` and `DEV_ADMIN_TOKEN` local only. Production admin access needs real authentication.
