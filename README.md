This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Authentication setup

The API requires Node.js 20.19 or newer and `DATABASE_URL` for PostgreSQL. It uses Prisma 7 with the PostgreSQL driver adapter; the API `dev` and `build` scripts generate the client automatically. This Prisma upgrade does not change the database schema. For future schema changes, use `npm run db:migrate` for local development or `npx prisma migrate deploy` to apply committed migrations in a deployed environment, then regenerate with `npm run db:generate` from `hospital-os-api`.

Patient accounts are created from `/register`. Hospital staff accounts are provisioned through `POST /api/auth/provision-staff`; set a strong `AUTH_PROVISIONING_KEY` in the API environment and send it in the `x-provisioning-key` header. Supported staff roles are `ADMIN`, `STAFF`, `DOCTOR`, `NURSE`, `RECEPTIONIST`, `PHARMACIST`, and `LAB_TECHNICIAN`. Keep the provisioning key on the server and never put it in the frontend.

For local development in PowerShell, generate a temporary key and start the API in the same shell so the process inherits it:

```powershell
Set-Location .\hospital-os-api
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
$env:AUTH_PROVISIONING_KEY = [Convert]::ToBase64String($bytes)
$rng.Dispose()
npm run dev
```

The key is only set for that PowerShell session. Restart the API after changing it. Send it only as the `x-provisioning-key` header from a trusted local API client; do not add it to frontend code or commit it.

Set `FRONTEND_URL` in the API environment to the exact frontend origin so credentialed requests can establish the HTTP-only session cookie.

Password reset email requires `RESEND_API_KEY` and a verified `AUTH_RESET_FROM_EMAIL` sender address. AI Copilot requires `AI_API_KEY` and `AI_MODEL`; `AI_BASE_URL` is optional and defaults to the OpenAI API base URL. These values belong only in the API server environment, never in frontend variables. After changing Prisma models, stop the API process, then run `npm run db:generate`; apply new committed migrations with `npx prisma migrate deploy`.

### Role pages

With the frontend running locally at `http://localhost:3000`, open the page for a role here:

| Role | Portal URL | Login URL |
| --- | --- | --- |
| Admin | `http://localhost:3000/admin-portal` | `http://localhost:3000/admin-login` |
| Staff | `http://localhost:3000/dashboard` | `http://localhost:3000/staff-login` |
| Doctor | `http://localhost:3000/doctor-portal` | `http://localhost:3000/doctor-login` |
| Nurse | `http://localhost:3000/nursing-portal` | `http://localhost:3000/nurse-login` |
| Receptionist | `http://localhost:3000/receptionist-portal` | `http://localhost:3000/receptionist-login` |
| Pharmacist | `http://localhost:3000/pharmacist-portal` | `http://localhost:3000/pharmacist-login` |
| Lab Technician | `http://localhost:3000/lab-technician-portal` | `http://localhost:3000/lab-technician-login` |
| Patient | `http://localhost:3000/patient-portal` | `http://localhost:3000/patient-login` |

General sign-in remains available at `http://localhost:3000/login`. Unauthenticated visits to a role portal redirect to its matching login URL. After sign-in, users are redirected to their role's portal above. Role-specific pages can also be opened directly using the URLs above.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
