# Přejeme! — MVP brief (cíl: spustit dnes)

Placená stránka s osobním přáním za 100 Kč. Uživatel projde wizardem, zaplatí, dostane unikátní odkaz + QR. Žádné uživatelské účty.

## Stack
Next.js 14 (App Router) · Tailwind · Supabase (DB + Storage) · Stripe Checkout · Anthropic API · deploy Vercel.

## Design
Soubor `prejeme-prototyp.jsx` v repu je závazný vizuální vzor (barvy, fonty Shrikhand + Bricolage Grotesque, „sticker" styl s tvrdými stíny, texty). Wizard i landing převzít 1:1, jen napojit na backend.

## Rozsah MVP — nic navíc
1. **Landing + 6krokový wizard** podle prototypu (příležitost → téma → jazyk a hudba → oslavenec → text s AI → náhled a platba).
2. **Uložení přání** do Supabase při přechodu na platbu:
   - tabulka `greetings`: `id uuid pk default gen_random_uuid()`, `slug text unique` (8 znaků, nanoid), `payload jsonb`, `paid boolean default false`, `created_at timestamptz default now()`
   - Storage bucket `photos` (public read, upload přes server route, max 3 × 5 MB, jen obrázky)
   - RLS zapnout; čtení/zápis pouze přes server (service role key), klient nikdy nesahá do DB přímo
3. **AI text**: server route `POST /api/generate` → Anthropic API, model `claude-sonnet-4-6`, max_tokens 1000. Prompt složit z payloadu (jméno, záliby, práce, místo, téma, jazyk, pokyny). Vrátit jen text.
4. **Platba**: `POST /api/checkout` vytvoří Stripe Checkout Session — jednorázově 100 CZK, `metadata.slug`, `success_url=/p/[slug]?paid=1`, `cancel_url` zpět do wizardu. Webhook `/api/stripe/webhook` na `checkout.session.completed` → `paid=true`. Ověřovat podpis webhooku.
5. **Stránka přání `/p/[slug]`** (server component): pokud `paid=false` → „Přání čeká na zaplacení". Jinak vykreslit: gradient tématu + emoji animace, nadpis se jménem, 3 fotky, text, tlačítko ▶ přehraje mp3 z `/public/music/` (žádný autoplay). Mobile-first — většina příjemců otevře z telefonu.
6. **QR kód**: balíček `qrcode`, zobrazit na success stavu spolu s odkazem a tlačítkem Kopírovat.

## Mimo MVP (dnes neřešit)
Účty, editace po zaplacení, vícejazyčné UI (jazyk se týká jen textu přání), e-maily, odpočet do narozenin, admin.

## Env proměnné
`NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `ANTHROPIC_API_KEY`. Všechny klíče jen server-side, nikdy v klientském bundlu.

## Právní mantinely (závazné)
- Témata = vlastní autorské styly. Nikde nepoužít názvy ani podobizny licencovaných postav (Shrek, Grinch, Game of Thrones…). Držet se názvů z prototypu.
- Hudba pouze z `/public/music/` — vlastní/AI nahrávky dodá majitel. Žádné cizí nahrávky, žádný streaming třetích stran.
- V kroku 4 checkbox: „Mám souhlas zobrazených osob se zveřejněním fotek." Bez zaškrtnutí nelze pokračovat.
- Patička: odkazy Obchodní podmínky a Ochrana osobních údajů (zatím stačí stránky s placeholder textem).

## Akceptační test (před nasazením ostrých klíčů)
Projít celý wizard s fotkami → AI vygeneruje text → Stripe test karta 4242 4242 4242 4242 → redirect na `/p/[slug]` → přání se zobrazí včetně fotek a QR → odkaz funguje v anonymním okně → neplacené přání se nezobrazí.
