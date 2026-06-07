# Native Federation Task

A microfrontend setup using Angular 22 and Native Federation. A host shell loads a financial dashboard microfrontend at runtime.

## Apps

| App | Role | Port |
|---|---|---|
| **shell** | Host (header + sidebar + router) | 4200 |
| **dashboard** | Remote (financial dashboard) | 4201 |

## Run

```bash
npm install
npm run start:dashboard   # terminal 1 — must start first
npm run start:shell       # terminal 2
```

Then open **http://localhost:4200**

## Tech

- Angular 22 (standalone, signals)
- @angular-architects/native-federation
- Tailwind CSS v4
- TypeScript 6
