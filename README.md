# GALAS NOCENG — Website V2

Custom Next.js + Supabase starter for SMU 13 Jakarta Utara, Angkatan 2000.

## Confirmed setup choices
- Committee WhatsApp: `6281296399870` (already set as the default).
- Domain: not selected yet. Deploy first to the temporary Vercel domain; connect the final domain later.
- Admins: the main organizer and multiple committee members can have admin access.
- Reunion date: Saturday, 23 January 2027. Venue: Walking Drums Ancol.

## Features in this starter
- Mahogany / burgundy / gold visual identity.
- Responsive homepage and archive gallery.
- Database-backed reunion reservation form; submissions are stored in Supabase and managed in the admin page.
- Public alumni photo submissions, stored with `pending` status.
- Admin sign-in and approve/reject moderation.
- Public gallery only displays approved database records.

## 1. Requirements
- Node.js 20.9+
- A Supabase project
- Vercel account for hosting (recommended)

## 2. Configure Supabase
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Project Settings → API, copy Project URL and anon/public key.
4. Copy `.env.example` to `.env.local` and fill:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_PANITIA_WHATSAPP` is already set to `6281296399870`; retain it unless the committee number changes.
5. In Authentication → Providers, enable Email provider.
6. Create an Auth user for the main organizer and each committee member who needs admin access.

## 3. Give admin access to multiple committee members
The admin page checks the trusted `app_metadata.role = "admin"` value. This can be assigned to multiple users; no single-admin limitation.

For each committee member:
1. Create their user in Supabase Authentication → Users (or use the supported invite flow).
2. Copy that user's UUID.
3. On your local computer, set the Supabase project URL and service-role key in the terminal environment (do not put the service-role key in `.env.local`, browser code, Git, or any `NEXT_PUBLIC_` variable).
4. Run:
   ```bash
   SUPABASE_URL="https://YOUR_PROJECT.supabase.co" SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_KEY" npm run grant-admin -- USER_UUID
   ```
5. Repeat for each admin user.
6. Each person signs in at `/admin` using their own email/password.

The included `scripts/grant-admin.mjs` preserves existing app metadata and adds the admin role. Treat the service-role key like a password; use it only on a trusted computer and never share it in chat.

## 4. Run locally
```bash
npm install
cp .env.example .env.local
# edit .env.local with the Supabase URL and anon key
npm run dev
```
Open http://localhost:3000

## 5. Domain and deployment
Since the final domain is not selected:
1. Deploy the project to Vercel using its temporary `*.vercel.app` address.
2. Add the three `NEXT_PUBLIC_...` environment variables in Vercel Project Settings → Environment Variables.
3. Test the site, database reservation submission, photo upload, admin login, and approval.
4. When the committee chooses a domain, add it in Vercel → Project → Settings → Domains.
5. Add the final domain to Supabase Authentication → URL Configuration → Site URL and Redirect URLs, then redeploy if needed.

## 6. Event information
The public event information is set to Saturday, 23 January 2027 at Walking Drums Ancol. The venue label is maintained in `src/lib/config.ts`.

## 7. Admin moderation
- Visit `/admin`.
- Sign in using an account that has `app_metadata.role = "admin"`.
- Review pending photos.
- Approve to publish or reject to keep the photo hidden.

## 8. Production checklist
- Confirm the committee WhatsApp number and test the prefilled message on desktop and mobile.
- Add CAPTCHA/rate limiting to reduce spam.
- Review photo consent and takedown requests.
- Note: this starter uses a public Supabase Storage bucket. Pending records are hidden from the website, but a public object URL may be accessible if someone knows the UUID path. For stricter privacy, switch to a private bucket and serve approved images through signed URLs.
- Add a privacy notice and contact for photo removal requests before public launch.

## Project structure
- `src/app`: website pages
- `src/components`: navigation, database reservation form, admin dashboard and photo moderation
- `src/lib/supabase`: browser/server clients
- `src/lib/config.ts`: public brand/event settings
- `supabase/schema.sql`: database tables, policies, storage bucket
- `scripts/grant-admin.mjs`: safely assign admin role to each committee user
- `public/images`: supplied reunion photos and artwork


## Homepage visual refresh (December 2026)
- Updated homepage to the mahogany / cream / gold vintage yearbook direction.
- Added quick links, memory gallery categories, and Digital Yearbook section.
- Set event date to Saturday, 23 January 2027; venue: Walking Drums Ancol.
- Hero class photo is displayed in a fixed 3:2 frame using `object-fit: contain` to prevent distortion.

## Mobile responsiveness update

The latest refresh includes a collapsible mobile navigation, mobile-first hero and countdown sizing, two-column shortcut cards, responsive gallery tiles, stacked reservation/upload forms, and single-column admin moderation cards on narrow screens. The navigation also exposes all primary links on phones and tablets.

To test locally, run `npm.cmd install` and `npm.cmd run dev`, then use Chrome DevTools (F12 → Toggle device toolbar) to review widths around 390px, 430px, 768px, and desktop. Also test the menu, upload form, database reservation submission, and admin moderation on a real phone before publishing.


## Branding update (December 2026)
- Header and footer wordmark use editable text: GALAS NOCENK (no logo image).
- Digital Yearbook heading remains live text with a gold underline (no banner image).
- The five shortcut icons are individual transparent PNG files in `public/images/icons/`.
- Shortcut labels and links remain HTML/React elements so they stay responsive and accessible.
- `.env.local` is intentionally not included. Copy it from your previous local project.


## Update branding (December 2026)

- Header now uses the supplied GALAS NOCENK reunion logo (`public/images/galas-logo.png`).
- Shortcut band uses icon-only PNG assets in `public/images/icons/`; the labels and descriptions remain normal responsive HTML text so they do not overlap or become unreadable.
- The five shortcut icons were cropped from the supplied horizontal reference strip. No embedded words from that strip are used as part of the icons.

Run locally:
```powershell
npm.cmd install
npm.cmd run dev
```
Copy `.env.local` from your existing project into this folder before testing Supabase features. WhatsApp is only used as a contact link for the committee; reservation submissions are stored in Supabase.


## Database reservations (latest update)
The header now uses a cream-and-gold text wordmark. The supplied GALAS NOCENK reunion artwork is used in the hero headline. The quick-menu artwork is icon-only with HTML text labels beside each icon.

Reservations are now stored in `public.reunion_reservations` instead of opening WhatsApp. To enable this feature on an existing Supabase project, open Supabase SQL Editor and run the new `create table public.reunion_reservations` section at the bottom of `supabase/schema.sql` (or rerun the full idempotent schema). Public visitors can insert a reservation but cannot read reservation records. Only authenticated users whose `app_metadata.role` is `admin` can view or update reservation status in `/admin`.

Admin reservation statuses: `new`, `contacted`, `confirmed`, `cancelled`. The admin page now shows reservation details and the pending photo moderation queue. WhatsApp remains available as a contact link from the admin reservation list, not as the reservation submission mechanism.


## Keamanan galeri: bucket Private

Versi ini memakai signed URL sementara untuk menampilkan foto:
- Galeri publik membuat signed URL hanya untuk record berstatus `approved`.
- Dashboard admin membuat signed URL untuk foto `pending` setelah admin terautentikasi.
- Bucket `reunion-gallery` harus disetel Private.

Urutan migrasi penting:
1. Deploy/jalankan kode versi ini terlebih dahulu (lokal untuk uji).
2. Di Supabase SQL Editor, jalankan `supabase/private-gallery-migration.sql`.
3. Buka Storage → Buckets → reunion-gallery → Edit bucket, pastikan **Public bucket OFF**.
4. Uji halaman `/gallery`, upload `/upload`, dan moderasi `/admin`.

Jangan jalankan ulang `supabase/schema.sql` pada project produksi tanpa meninjau seluruh perubahan. File schema utama kini mendefinisikan bucket sebagai Private untuk instalasi baru.


## Private Storage launch steps (important before publishing)

The project code already uses temporary Supabase signed URLs for alumni-submitted photos:
- `/gallery` requests signed URLs only for rows with `status = approved`.
- `/admin` requests signed URLs for pending photos after the admin is signed in.
- `/upload` uploads a file and inserts its database row with `status = pending`.

Before making the site public on Vercel, in the Supabase project used by this site:
1. Deploy/test this code first.
2. Run `supabase/private-gallery-migration.sql` in SQL Editor. This sets `reunion-gallery` to private and installs the scoped Storage read/upload policies.
3. In Storage → Files → reunion-gallery → Edit bucket, confirm **Public bucket is OFF**.
4. Verify the bucket shows Private. Test an approved photo on `/gallery`, a pending photo in `/admin`, and confirm a logged-out visitor cannot open the pending file URL.

The files in `public/images/` are static website artwork/archive assets and remain public by design. Only alumni uploads in the `reunion-gallery` bucket are protected by this Private Storage setup.

Security note: `.env.local`, `.next`, and `node_modules` are deliberately excluded from the distribution ZIP. Keep your local `.env.local` file and configure the same public Supabase URL/key and committee WhatsApp value as Vercel environment variables. Never place a Supabase service-role key in a `NEXT_PUBLIC_` variable or browser code.

## Alumni Message Wall (V8 update)

To activate the moving alumni message cards on the homepage:

1. Open the Supabase project SQL Editor.
2. Run `supabase/message-wall-migration.sql` once.
3. Deploy the updated V8 source to Vercel.
4. Open `/admin`, sign in, and find a reservation that includes a message.
5. Tick **Tampilkan di Message Wall** to publish that name and message. Untick it to hide the card again.

Only the approved name and message are exposed through the `reunion_message_wall` view. WhatsApp numbers, class/group, attendance and reservation details are not exposed to public visitors. Existing reservations default to hidden.


## V9 — Homepage routing, venue and gallery lightbox
- Restored the actual reunion homepage at `/`; the gallery page is separate at `/gallery`.
- Set the public event venue to Walking Drums Ancol on the homepage and in `src/lib/config.ts`.
- The `/gallery` page now uses the same client-side lightbox for both archive photos and approved alumni uploads.
- Lightbox opens above the full page using a document-level portal, supports close, previous/next, Escape and arrow keys, and locks background scrolling while open.
- Kept the existing `public/images/` assets and the private Supabase Storage signed-URL flow for alumni uploads.


## V9.1 Message Wall readability update
- Alumni Message Wall cards now show up to 6 lines of message text (previously 3).
- Card minimum height increased on desktop and mobile to reduce cramped/cut-off appearance.
- No database, reservation, admin, gallery, or image assets changed in this update.


## Update V9.2 — Google Maps & ukuran kaos

- Nama lokasi Walking Drums Ancol pada halaman utama dan bagian acara dapat diklik untuk membuka Google Maps.
- Form reservasi memiliki pilihan ukuran kaos: S, M, L, XL, 2XL, 3XL, 4XL.
- Jumlah peserta tetap tersedia.
- Ukuran kaos ikut disimpan ke kolom `shirt_size` dan ditampilkan pada tabel admin.

### Penting: update database Supabase
Sebelum mencoba submit reservasi dengan versi ini, buka Supabase → SQL Editor, lalu jalankan isi file `supabase/shirt-size-migration.sql`. Ini menambahkan kolom ukuran kaos pada database yang sudah ada.
