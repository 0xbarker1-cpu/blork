# Blork Trading Company

Public URL: [https://0xbarker1-cpu.github.io/blork/blork-trading/](https://0xbarker1-cpu.github.io/blork/blork-trading/). This folder is one site in the shared Pages repo. See the repository README for how sites are built and listed.

Marketing site for **Blork Trading Company LLC**, a fictional physical merchant of crude oil, natural gas, and refined products, and a supplier of intermodal chassis and tank equipment. Headquarters, in the story, are in Wilmington, Delaware. Founded 12 March 2020 by Elena Voss and Marcus Chen.

This is a design exercise. People, counterparties, volumes, certifications, and suite numbers are invented. The quote and careers forms stay in the browser and do not send email.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:3847](http://127.0.0.1:3847).

```bash
npm run lint
npm run build
npm start
```

## Stack

- Next.js 15 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui primitives (Button, Input, Textarea, Label, Select, Checkbox) on Base UI
- GSAP with ScrollTrigger for the hero reveal, scroll reveals, stat counters, hero parallax, and a pinned cargo sequence
- Photography from [Unsplash](https://unsplash.com)

## Pages

- `/` Home
- `/about` Story, leadership, timeline, offices
- `/products` Crude, gas, refined products, chassis
- `/logistics` Supply chain and locations
- `/sustainability` HSE, compliance, and the fictional certificates
- `/careers` Open seats and an application form
- `/contact` Desks and a quote form
- `/legal` What is fictional
