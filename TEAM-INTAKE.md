# What's still needed

Everything on this list is a placeholder I invented so the site would build and
you could see the layout. Each one is marked `TODO` in the file it lives in.
Fill them in (or hand this list to someone in the lab) and delete this file when
it's empty.

The quickest route for most of these is the **Reddy Lab Site Updater** page —
fill in a form, press the button, done.

---

## 1. Photos

Done for nine people — Krishna, Emilia, Mariah, Morgan, Lian, Jenny, Ana,
Martyna and Irfan. They live in `images/team/` at 512x512, all framed the same
way.

Still needed: **Claudia Alvarez**, **Riya George**, **Joe Mattei**,
**Max Schwarzkopf**, and the lab pets. Send them and they can be cropped to
match; until then those profiles show lettered placeholders.

Emilia's photo was too tightly cropped to match the shared framing, so it is
scaled to the same face size, centred and set on black rather than extended. A
slightly wider original would let it match the others exactly.

Two of the photos already in were small by the time they arrived — Ana
(200x200) and Jenny (236x295) — so they had to be enlarged about 2.5 to 3x and
are a little soft. If the originals are larger, resending them will sharpen
those two.

## 2. New members — `_members/`

For each of the six new people I need: **email**, **start month** (`YYYY-MM`),
and a **short bio**. I guessed the start months; all six are marked `TODO`.

| File | Name | Role I used | Still needed |
| --- | --- | --- | --- |
| `lian-jacobs.md` | Lian Jacobs, Ph.D. | postdoc | email, start month, bio, confirm "Ph.D." |
| `jenny-matlack.md` | Jenny Matlack, Ph.D. | postdoc | email, start month, bio, confirm "Ph.D." |
| `claudia-alvarez.md` | Claudia Alvarez | phd | email, start month, bio |
| `martyna-griciunaite.md` | Martyna Griciunaite | phd | email, start month, bio, link for Dr. Yu Chen |
| `ana-macedo.md` | Ana Macedo | undergrad | email, start month, bio |
| `riya-george.md` | Riya George | undergrad | email, start month, bio |

Ana is listed as "Undergraduate Technician" and Riya as "Undergraduate
Researcher", per your note.

## 3. Existing members — `_members/`

I added a `start:` month to Krishna, Emilia, Mariah and Morgan so the timeline
would draw. **All four are guesses** — please correct them:

- `krishna-reddy.md` — `start: 2025-01`
- `emilia.md` — `start: 2025-03`
- `mariah.md` — `start: 2025-06`
- `morgan.md` — `start: 2025-06`

## 4. Alumni — `_members/`

I guessed the dates for all three. Also worth adding where each of them went
next, in `description:`.

- `irfan.md` — Irfan Sharif, `2025-05` → `2026-05`, was "Undergraduate Student"
- `joe-mattei.md` — Joe Mattei, dates **and role unknown**
- `max-schwarzkopf.md` — Max Schwarzkopf, dates **and role unknown**

## 5. Lab pets — `_members/`

I have no names at all. `_members/pet-example.md` is a dummy so the section isn't
empty — copy it once per pet and then delete it.

## 6. Instruments — `_data/instruments.yaml`

Every entry is a guess based on the methods described on the Research page.
Correct the names and models, delete anything you don't have, add what's missing,
and swap `images/photo.jpg` for real photos.

## 7. Resources — `resources/index.md`

Three "shared knowledge" cards are stubs: *first week in the lab*, *useful
databases & tools*, *writing & figure conventions*. Either write them as
protocols in `_protocols/` and link them, or delete the cards.

## 8. Raw data links — `_data/sources.yaml`

Structures and data are wired up for the three papers that have them:

- **NSMB 2025** — PDB 9BGY, 9BGZ, 9BH0, 9BH1, 9BH2; EMD-44526–44530; Addgene
  plasmids; data-availability link
- **JACS 2023** — PDB 7UGV, 7UGX
- **JGP 2022** — PDB 7RCP, EMD-24405

The five older papers (2014–2016) have no buttons. If raw data exists anywhere
for them — a repository, supplementary files, a Zenodo record — tell me and I'll
add it. Otherwise they're fine as they are.

One thing to check: the **Addgene** button links to plasmid 240248 only, as a
stand-in for the set (240248, 240249, 240251, 240252). If there's a single
Addgene page for the whole article, that link would be better.

## 9. Our Philosophy — `philosophy/index.md`

Written in your voice from what the site already says about the lab, but it is a
**draft** and says so in a box at the top. Rewrite it however you like, then
delete the box.

## 10. Example content to delete

- `_musings/2026-12-01-why-we-reconstruct-ancient-proteins.md`
- `_protocols/expressing-and-purifying-a-transporter.md`
- `_members/pet-example.md`
- `_posts/2019-01-07-example-post-1.md` and the two other example posts
