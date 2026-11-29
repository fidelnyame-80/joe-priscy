# Wedding website template

A Next.js starter with the original floral layout, animated cover, countdown, photo albums, order of service, guest Wedding Wall, quiz, and bingo.

## Run

Requires Node.js 20.9+.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to check a production build.

## Set up a wedding

1. Edit `app/site-content.ts` to set the names, unique storage key, date, time zone, venue, palette, photos, quiz and programme. The date ribbon, countdown and calendar download use the same start time.
2. Add client images to `public/` and update the paths in the config. Paths start with `/`, for example `/couple/cover.webp`. Replace the sample venue, ceremony and gallery content before sharing.
3. Add RSVP phone contacts if needed. Guests RSVP by phone. Add gift entries to enable payment details and copy buttons. See the `gifts` type for the fields. Gift entries are visible to guests.
4. Deploy to a host that runs the Next.js server routes. The site works locally without environment variables. The Wedding Wall stores photos on that device until sharing is configured.

## Enable shared Wedding Wall uploads

Copy `.env.example` to `.env.local` for local testing or enter the variables in your hosting project. Give each wedding its own R2 bucket and bucket-scoped credentials. Enable a public bucket URL for the guest gallery and set `R2_PUBLIC_URL` to that URL. Add a CORS rule allowing your deployed origin (and http://localhost:3000 for local testing if needed), methods PUT, GET and HEAD, the Content-Type header, and an exposed ETag header.

For moderation, use a dedicated Supabase project. Run `supabase/wedding-memories.sql`, then create the single moderator under Authentication → Users. In SQL Editor, grant that account the role with the same address you set in both email environment variables.

```sql
insert into public.wedding_moderators (user_id)
select id from auth.users where lower(email) = lower('moderator@example.com')
on conflict do nothing;
```

Build again after changing public environment variables. Upload a photo from a guest browser, open it on a second device, and check deletion from the uploading browser and from the moderator account.
