# Phone Shop

Phone Shop is a mobile phone storefront built with React and an Express API. Browse the catalog by category, search for a phone, open its product page, and add an item to the cart.

[Open the live demo](https://donyamardani.github.io/phone-shop/)

## Features

- Home page with a promotional slider, categories, and discounted products
- Product search, category browsing, and individual product pages
- Shopping cart and account profile
- Password sign-in, SMS one-time codes, and password recovery

## Tech stack

- **Storefront** — React, Vite, Tailwind CSS, React Router, Redux Toolkit, and Swiper
- **API** — Node.js, Express, MongoDB, and Mongoose
- **Deployment** — GitHub Actions builds the storefront for GitHub Pages

## Run locally

You'll need Git, Node.js 22.12 or newer, npm, and access to a MongoDB instance.

### 1. Start the API

```bash
git clone https://github.com/donyamardani/phone-shop.git
cd phone-shop/backend
npm ci
```

Set these values in `backend/.env`. Use a database you control and a unique JWT secret for local development.

```dotenv
PORT=5001
DATA_BASE=mongodb://127.0.0.1:27017/phone_shop
JWT_SECRET=replace-with-a-random-local-secret
SERVER_URL=http://localhost:5000
FRONT_URL=http://localhost:5173
SMS_KEY= *******
```

```bash
npm run dev
```

The API serves [Swagger documentation](http://localhost:5001/api-docs). SMS flows require an SMS provider key configured through `SMS_KEY`. To browse a populated catalog locally, add sample products and categories to your database. Sample documents are available in [`backend/Seeds/`](backend/Seeds/).

### 2. Start the storefront

Open a second terminal in the `phone-shop` directory. Create `.env.local` in that directory with the following values. Keep the trailing slash on both URLs because the storefront appends API paths and image paths directly.

```dotenv for frontend
VITE_BASE_URL=http://localhost:5001/api/
VITE_BASE_FILE=http://localhost:5001/upload/
```

```bash
npm ci
npm run dev
```

Open the URL Vite prints. With the default port, the storefront is available at [http://localhost:5173/phone-shop/](http://localhost:5173/phone-shop/).

## Project structure

| Path | Contents |
| --- | --- |
| [`src/Pages/`](src/Pages/) | Storefront, product, cart, sign-in, and profile pages |
| [`src/Store/`](src/Store/) | Redux store and cart and authentication state |
| [`src/Utils/FetchData.js`](src/Utils/FetchData.js) | Shared API request helper |
| [`backend/Modules/`](backend/Modules/) | API modules for the catalog, accounts, cart, and other features |
| [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) | GitHub Pages deployment workflow |
