# Micro Frontend App (Module Federation)

## Structure

- `home-` → Host application
- `product-detail` → Remote module
- `wishlists-` → Remote module
- `backend_data` → Backend server

---

## Install

Install all dependencies across the monorepo:

```bash
npm run install:all
```

---

## How to Run

### Development (host + backend)

```bash
npm run dev
```

---

### Backend only

```bash
npm run server
```

---

### Host only (development mode)

```bash
npm run dev:host
```

---

### Build all apps

```bash
npm run build:all
```

---

### Preview all apps

```bash
npm run preview:all
```

---

### Full stack run (build + backend + host + remotes)

```bash
npm run serve:all
```

---

### Full stack run (no build required)

```bash
npm run start:all
```

---

## Important Notes

- Remote apps must be built before running in preview mode.
- Module Federation requires each remote to expose a valid remoteEntry.js.
- Ensure all remote preview servers are running before loading the host.
- Use preview:all or serve:all for full integration testing.
- Dev mode (npm run dev) runs only host + backend.
