# Laoshi Jeeh — Private ESL Booking Website

This is a Next.js + Supabase booking website starter made for Laoshi Jeeh. It includes a public teacher profile, class plans, open-slot calendar, booking requests, WeChat contact instructions, and a private teacher dashboard.

## Included features

- Public teacher profile and class plan page
- 25-minute and 50-minute availability slots
- Student booking request form (student, parent, WeChat ID, plan, platform, notes)
- Slot locking to prevent two students requesting the same open time
- Manual payment workflow: privately send the QR code through WeChat, verify the deposit yourself, then update payment and booking status
- Admin login and dashboard
- Add and remove open availability slots
- Confirm, complete, reject, or cancel bookings
- Philippine Time display

## Before publishing: personalize the website

Open `lib/config.ts` and update:
- `wechatId`: your exact WeChat ID
- teacher introduction and tagline
- plan names/details/prices as you decide

Prices are intentionally shown as "Contact for pricing" so no amount is invented. Payment QR codes are intentionally NOT public on the website.

## 1. Connect Supabase

In Supabase:
1. Open your project.
2. Go to **SQL Editor**.
3. Create a new query.
4. Copy all of `supabase/schema.sql` into the editor.
5. Click **Run**.

## 2. Create your administrator login

1. In Supabase, open **Authentication → Users**.
2. Choose **Add user** and create your own email/password login.
3. Copy the user's UUID from the Users table.
4. In SQL Editor, run this statement after replacing the example UUID:

```sql
insert into public.admin_users (user_id)
values ('PASTE-YOUR-SUPABASE-AUTH-USER-UUID-HERE');
```

Only add your own trusted teacher account as an administrator. Do not share your admin login.

## 3. Add environment variables

Copy `.env.example` to `.env.local` for local development, then enter the values from **Supabase → Project Settings → API** (or the Connect dialog):

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_YOUR_KEY
```

Use the publishable/anon key only. Never put a Supabase secret/service-role key in a `NEXT_PUBLIC_` variable or commit it to GitHub.

## 4. Run locally (optional)

Install Node.js, then in the project folder run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## 5. Deploy to Vercel

1. Upload the project folder to a new GitHub repository (or replace the code in your existing repository only after backing it up).
2. In Vercel, import that GitHub repository.
3. In **Project → Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Deploy. If you change environment variables, redeploy.

## How your payment workflow works

1. A student selects a class plan and an open time.
2. They send a booking request with their WeChat ID.
3. The selected slot is held while the request is pending.
4. You contact the parent/student privately on WeChat and send your QR code.
5. After checking the 50% deposit, open `/admin`, update payment status to **Deposit verified**, and booking status to **Confirmed**.
6. After the lesson, change the booking status to **Completed**.
7. If you reject/cancel a request, its future slot is released automatically.

The website does not collect or process payments. It records your manual verification status only.

## Important limitations / next enhancements

- Students do not yet have their own login portal or package-credit balance page. Booking is by request form and WeChat ID in this first release.
- Package prices and exact class-credit rules need your final amounts and policies before they can be automated.
- Email/WeChat automatic notifications are not included.
- This starter uses Supabase Row Level Security and database functions for booking protection. Review the SQL and test with a separate student/browser before accepting real bookings.
