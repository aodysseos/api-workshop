# 🛍️ API Workshop — Shopping App

A small, hands-on project for learning how to build a **REST API**. It's a
shopping app with a working **React + TypeScript** frontend and a
**Node.js + Express + TypeScript** backend that is **intentionally incomplete**.

Your job: finish the API by implementing the endpoints marked `TODO`. Each one
has a step-by-step "recipe" in the comments telling you what to do, which HTTP
status codes to use, and which edge cases to handle. When you get them right, the
shopping cart in the UI will start working. 🎉

---

## What's in the box

```
api-workshop/
├── server/   # Express REST API (TypeScript) + JSON file "database"
└── client/   # React + TypeScript frontend (Vite)
```

- **Data storage** is just JSON files in `server/data/` — no database to set up.
- **No auth**, no build tooling to fight with. Focus is 100% on the API.

---

## Running it

You need **Node.js 18+**. Open two terminals.

**1. Start the API** (port 4000):

```bash
cd server
npm install
npm start        # or: npm run dev   (auto-restarts on changes)
```

**2. Start the frontend** (port 5173):

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173. The product list and sorting work right away.
The cart won't — that's your job.

---

## Your tasks (in suggested order)

Open `server/src` ... actually the routes live in `server/routes/`. Look for the
`TODO` markers. Implement them in this order:

### Products — `server/routes/products.ts`
- [ ] `GET /api/products/:id` — fetch a single product (or `404`)
- [ ] `POST /api/products` — create a product (validate → `201` + `Location`)
- [ ] `PUT /api/products/:id` — update a product (or `404`)
- [ ] `DELETE /api/products/:id` — delete a product (`204`)

### Cart — `server/routes/cart.ts`
- [ ] `POST /api/cart/items` — add a product to the cart
- [ ] `PUT /api/cart/items/:productId` — change an item's quantity (0 = remove)
- [ ] `DELETE /api/cart/items/:productId` — remove an item (`204`)
- [ ] `DELETE /api/cart` — empty the cart (stretch goal)

The endpoints `GET /api/products` and `GET /api/cart` are **already done** — read
them first; they're your reference for everything else. The file helpers in
`server/lib/storage.ts` (`readData` / `writeData`) are also done, so you never
touch the filesystem directly.

> Tip: every unfinished endpoint currently returns `501 Not Implemented`. Replace
> that stub with your code.

---

## Testing your endpoints with curl

```bash
# DONE — list & sort
curl "http://localhost:4000/api/products?sort=price&order=desc"

# DONE — view cart
curl http://localhost:4000/api/cart

# After you implement them:
curl http://localhost:4000/api/products/1

curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"New Thing","price":9.99,"category":"misc"}'

curl -X POST http://localhost:4000/api/cart/items \
  -H "Content-Type: application/json" \
  -d '{"productId":1,"quantity":2}'

curl -X PUT http://localhost:4000/api/cart/items/1 \
  -H "Content-Type: application/json" \
  -d '{"quantity":3}'

curl -X DELETE http://localhost:4000/api/cart/items/1
```

You can type-check your work without running anything:

```bash
cd server && npm run typecheck
```

---

## REST principles cheat sheet

| Method   | Use for                          | Typical success code |
| -------- | -------------------------------- | -------------------- |
| `GET`    | Read data (never changes it)     | `200 OK`             |
| `POST`   | Create a new resource            | `201 Created`        |
| `PUT`    | Replace/update a resource        | `200 OK`             |
| `DELETE` | Remove a resource                | `204 No Content`     |

Common error codes:

| Code  | Meaning                                              |
| ----- | --------------------------------------------------- |
| `400` | Bad request — the client sent invalid data          |
| `404` | Not found — the resource doesn't exist              |
| `501` | Not implemented — (the placeholders you'll replace) |

Other conventions used here:
- **Resources are nouns, URLs are plural**: `/api/products`, `/api/cart/items`.
- **Use the URL path for identity** (`/products/5`) and the **query string for
  filtering/sorting** (`/products?sort=price&order=asc`).
- **`GET` is safe** (no side effects); **`PUT`/`DELETE` are idempotent** (running
  them twice leaves the same end state).
- Return **meaningful status codes** and a JSON `{ error }` body on failure.

Happy building! 🚀
