# Green Global Landscape — Full-Stack Web Application

Full-stack **React.js (Vite)** frontend and **Node.js (Express)** backend recreation of [greengloballandscape.in](https://greengloballandscape.in/) with clean MVC architecture, real-time cart & checkout, service catalog, garden project portfolio, and contact inquiry persistence.

## Project Structure

```text
greenglobal/
├── package.json              # Workspace helper scripts
├── server/                   # Node.js + Express REST API (MVC)
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── index.js          # Server entry point
│       ├── app.js            # Express app & middleware
│       ├── config/env.js     # Environment configuration
│       ├── controllers/      # Route handlers (products, services, projects, orders, contact)
│       ├── routes/           # Modular REST routers
│       ├── data/             # Catalog data & JSON file store for orders/inquiries
│       └── middleware/       # 404 & global error handler
└── client/                   # React.js + Vite SPA
    ├── package.json
    ├── vite.config.js        # Dev proxy (/api -> http://localhost:5001)
    ├── public/images/        # Downloaded imagery from greengloballandscape.in
    └── src/
        ├── App.jsx           # Router & global shell
        ├── context/          # Persistent CartContext
        ├── services/         # API client & INR formatter
        ├── components/       # Navbar, Footer, HeroSlider, ProductCard
        ├── pages/            # Home, Products, ProductDetail, Services, ServiceDetail, Projects, Cart, Checkout, Contact
        └── styles/           # Theme variables & global CSS
```

## Getting Started

1. **Install dependencies** (both backend and frontend):
   ```bash
   npm run install:all
   ```

2. **Start the Node.js API server** (port `5001`):
   ```bash
   npm run dev:server
   ```

3. **Start the React.js frontend** (port `5173`, proxies `/api` to `http://localhost:5001`):
   ```bash
   npm run dev:client
   ```

4. Open `http://localhost:5173` in your browser.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | API health check |
| `GET` | `/api/products` | List products (`?category=`, `?featured=true`, `?search=`) |
| `GET` | `/api/products/:idOrSlug` | Single product details |
| `GET` | `/api/services` | All 9 garden services & 5 management pillars |
| `GET` | `/api/services/:slug` | Individual service detail |
| `GET` | `/api/projects` | Garden project portfolio (`?category=`) |
| `POST` | `/api/orders` | Validate cart items & persist a new order |
| `GET` | `/api/orders` | View submitted orders |
| `POST` | `/api/contact` | Submit & persist a consultation inquiry |
| `GET` | `/api/contact` | View submitted inquiries |
