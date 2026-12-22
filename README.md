# PPE Program Home

Employee landing for a B2B PPE store. After sign-in with a 6-digit account #, the mock employee for that account lands on a program hub that shows **standing eligibility**, last placed orders, scanning, scan results, and recommended options for eyewear, footwear, apparel, uniforms, and wellness (orthotics).

Benefits that are not in the account program still appear on the profile, scanners, and catalogs, with the message **Your program does not provide this benefit.**

This is a browser-only mock. There is no real authentication, scanner hardware, or checkout.

## What you can do

1. **Account sign-in** — 6-digit account #. Demo accounts are listed on the sign-in card.
2. **Program Home** — employee profile for that account, standing eligibility for every benefit area (employee eligibility and scan status), last placed orders that add to cart, and category cards.
3. **Program designer** — `/designer` to create or edit account setups, toggle Eyewear / Footwear / Apparel / Uniforms / Wellness, and view the employee profile.
4. **Last placed orders** — click **Add last order to cart** to drop that order into the cart drawer.
5. **See recommended options** — scan-matched styles for that category.
6. **See scan results** — face scan for eyewear, foot scan for footwear, pressure scan for wellness orthotics, and body scan for apparel and uniforms.
7. **Apparel allotment** — 2 FR pants, 1 FR jacket, and 3 FR shirts this cycle (not a dollar subsidy).

## Demo accounts

| Account # | Employer | Program |
| --- | --- | --- |
| `482910` | Northline Energy | Eyewear, footwear, apparel, uniforms |
| `391204` | Harborline Logistics | Footwear only |
| `517608` | Cedar Ridge Utilities | Footwear and eyewear |
| `628441` | Summit Fabrication | Full program including Wellness |

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:43129](http://127.0.0.1:43129).

Sign in with a demo account #, or click **Use account**, then **Sign in to your program**.

Open **Program designer** from the sign-in page to edit a setup.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, and shadcn/ui.
