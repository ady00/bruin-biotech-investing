# Design

How the Bruin Biotech Investing site should look and why. Read this before changing anything visual. It records what Sumer decided during the December 2026 redesign, so settled choices don't get reopened.

## The feel
A professional investment organization at UCLA. The reference is Tiger Management's site: a confident first page, the name, and very little else. It should not look artificial or like a template.

When unsure, remove something. Filler points and extra bullets have been cut every time.

## Settled choices

| Area | Decision |
|---|---|
| Cover | 3D DNA made of beads. A brain and smooth strands were both tried and rejected (the strands were "too gooey"). |
| Top left | Logo plus "Bruin Biotech Investing". Logo alone was tried and reverted. |
| Menu | Work, Team, Join Us, Contact Us |
| Home page order | Cover, Our Focus and Our Mission, Where Our Members Go, Who We're Looking For |
| "Why We Exist" | On Join Us, not the home page |
| Home section headings | Red. Text under them is black. |
| Cover text | "Bruin Biotech Investing" and "UCLA's premier healthcare investment organization" stay black |
| Portfolio section | Same light background as every other page, never a black block |
| Portfolio content | Large call and price target, then the chart. No list of thesis points. No caption or disclaimer under the chart. |
| Portfolio chart | Clean lines, like a stock chart. No DNA or decorative shapes in charts. |
| Newsletter rows | One headline per issue |
| Contact page | A form with a "Send" button. No personal names. Email subject: "Inquiry from First Last". |
| Theme | Light only |

An alternate version of the whole site was also built and rejected in favor of this one.

## Building blocks
Colors are defined in `src/app/globals.css`. Use the variables, not new hex values.

- **Red** `--color-primary` (#B00010): home section headings, main buttons, the call, the most likely scenario. Button hover is #8C000D.
- **Background** #FAFAFA, **surface** #FFFFFF, **text** #0F0F0F, **secondary text** #52525B, **lines** #E4E4E7.
- **Fonts:** Marcellus for headings (`font-heading`), Source Sans for everything else.
- **Main button:** red pill, white semibold text. Secondary actions are underlined links.
- **Page width:** `max-w-7xl` with `px-4 sm:px-6 lg:px-8`.
- **Inner pages** start with `PageHeader`.

## Motion and phones
Lag on phones has come up more than once, so it is a requirement, not polish.

- Text must never wait for the 3D to load. `DNAEntrance` stays a separate download.
- Phones get fewer pixels and simpler beads (`IS_PHONE` in `DNAEntrance.tsx`). Don't raise these without testing on a real phone.
- The DNA stops drawing when it is off screen.
- Member logos are small static files. Keep new ones around the current size (under 10 KB).
- Everything must still work with reduced motion turned on.

## Words
- Short and plain. No em dashes, no filler, no hype.
- Investment numbers come from the memo. Never estimate one to fill a chart.

## Before calling a visual change done
1. Follow `.claude/skills/verify/SKILL.md`.
2. Check at 375px wide and on desktop.
3. For a big change in direction, show it next to the current version and let Sumer pick.
4. If he settles something new, update the table above.
