# Filipe Flooring

Responsive flooring company website with a public reviews feed, Cognito-protected admin moderation, a contact form, and a serverless API.

## Production architecture

- **Frontend:** React, TypeScript, and Vite. The static build is uploaded to an S3 bucket and served through CloudFront.
- **API:** API Gateway HTTP API, AWS Lambda running Node.js 22, and DynamoDB.
- **Admin sign-in:** Amazon Cognito User Pool. Admin API routes require a valid access token and membership in the `admins` group.
- **Public API:** Review listing, statistics, and review submission routes are public. New submissions enter as pending.
- **API origin:** `https://api.filipeflooring.com`.

The S3 bucket and CloudFront distribution are managed outside `api/template.yml`; the template manages the API, Lambda, DynamoDB, and Cognito resources.

## Requirements

- Node.js 22.12 or later and npm
- AWS CLI and AWS SAM CLI for AWS deployment
- Docker Desktop for local DynamoDB development
- AWS credentials for the target account and region

## Local development

1. Start DynamoDB Local at `http://localhost:8000` and create the `Reviews` table using `api/infra/table.json`.
2. In `api/`, copy `.env.example` to `.env`. Keep the local DynamoDB endpoint and development auth values there.
3. In `web/`, copy `.env.example` to `.env.local` and set the Formspree endpoint used for local development.
4. Install dependencies and start the API and web app in separate terminals:

   ```powershell
   cd api
   npm ci
   npm run dev
   ```

   ```powershell
   cd web
   npm ci
   npm run dev
   ```

Local admin auth uses `VITE_AUTH_MODE=dev` and `VITE_DEV_ADMIN_TOKEN`; the token must match `DEV_ADMIN_TOKEN` in `api/.env`. These settings are for local development only.

## Build and deploy

### API

`api/template.yml` is the AWS SAM template and should be versioned with the source code. It defines the DynamoDB table, HTTP API, Lambda function, Cognito User Pool, client, domain, and `admins` group.

From `api/`:

```powershell
npm ci
npm run deploy
```

For a fresh clone without local SAM deployment settings, run `npm run build`, then `sam deploy --guided` once. SAM saves the answers to a local `samconfig.toml`. Later API updates can use `npm run deploy`.

The deployment region is `us-east-1`. Set `SiteUrl` to the exact canonical website origin, including `https://` and whether it uses `www`. The API's CORS check requires an exact origin match. Cognito callback and logout URLs use the same `SiteUrl`.

After deployment, get `TableName`, `UserPoolId`, `UserPoolClientId`, and `CognitoDomain` from the CloudFormation stack's **Outputs** tab. The frontend build needs the Cognito values below.

### Frontend

The frontend package has a build command but no AWS deploy script. Set these values in the production build environment or in an ignored local `web/.env.production` file:

```env
VITE_API_URL=https://api.filipeflooring.com
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
VITE_COGNITO_USER_POOL_ID=your-user-pool-id
VITE_COGNITO_CLIENT_ID=your-user-pool-client-id
VITE_COGNITO_DOMAIN=your-cognito-domain-without-https
```

From `web/`, build the static site and upload `dist/` to the S3 bucket configured as the CloudFront origin:

```powershell
npm ci
npm run build
aws s3 sync .\dist s3://YOUR_SITE_BUCKET
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

Use `--delete` with `aws s3 sync` only when the destination bucket or prefix contains only this site's build files; that option removes destination files missing from `dist/`.

### Seed data

`api/scripts/seed.ts` writes its hard-coded reviews to the DynamoDB table and approves each one, updating the review statistics. It is not idempotent: every run creates new review IDs and duplicates the entries. Run it only once after checking the data, and only use real, authorized testimonials on the public site.

For AWS, run the script from `api/` with AWS credentials configured. Do not use the local `npm run seed` command for production because it loads `.env`, which is configured for DynamoDB Local. Set the deployed table name from CloudFormation Outputs and omit `DYNAMODB_ENDPOINT`:

```powershell
$env:AWS_REGION = "us-east-1"
$env:TABLE_NAME = "YOUR_CLOUDFORMATION_TABLE_NAME"
Remove-Item Env:DYNAMODB_ENDPOINT -ErrorAction SilentlyContinue
aws sts get-caller-identity
npx tsx scripts/seed.ts
```

Confirm `get-caller-identity` shows the intended AWS account before running the seed.

## Environment files and version control

- Commit `api/.env.example` and `web/.env.example` as templates.
- Do not commit `api/.env`, `web/.env.local`, `web/.env.development`, `web/.env.production`, or other real `.env*` files. They are ignored by `.gitignore`.
- Do not commit AWS access keys, secrets, or `VITE_DEV_ADMIN_TOKEN` for production. Values beginning with `VITE_` are included in the browser build and must be treated as public.
- `api/samconfig.toml` is ignored and stays local. It contains deployment parameters, not AWS credentials. A fresh checkout should create it with `sam deploy --guided`.
- Commit `api/template.yml`, application source files, and both `package-lock.json` files.

## Project commands

| Folder | Command | Purpose |
| --- | --- | --- |
| `web/` | `npm run dev` | Start the Vite development server |
| `web/` | `npm run build` | Type-check and build the frontend into `dist/` |
| `web/` | `npm run lint` | Run ESLint |
| `api/` | `npm run dev` | Start the local API |
| `api/` | `npm run typecheck` | Check API TypeScript types |
| `api/` | `npm test` | Run API tests |
| `api/` | `npm run deploy` | Build and deploy the API with SAM |
| `api/` | `npm run seed` | Seed the local DynamoDB instance from `.env` |
