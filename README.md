# Apple Store - MERN Stack Edition

A full-stack conversion of the original PHP Apple Store project to **MERN** (MongoDB, Express, React, Node.js). The look and feel of the original storefront is intentionally preserved: the same CSS values, colours, typography, spacing, hover effects, product imagery, banners and videos are used.

The original PHP files are left untouched in the parent folder for reference. This folder contains the working MERN application.

---

## 1. Theme preservation (important)

The theme was treated as the source of truth during the conversion.

| Original theme file | MERN location | Notes |
| --- | --- | --- |
| `css/home.css` | `client/src/styles/home.css` | Copied as-is |
| `css/login.css` | `client/src/styles/login.css` | Copied as-is |
| `css/registration.css` | `client/src/styles/registration.css` | Copied as-is |
| `css/checkout.css` | `client/src/styles/checkout.css` | Copied as-is |
| `css/all.css` | `client/src/styles/all.css` | Copied as-is |
| `css/iphone.css` | `client/src/styles/iphone.css` | CSS values unchanged; product-card classes are namespaced with `cat-*` so they do not collide with `home.css` inside a single-page app |
| Header/footer inline CSS | `client/src/styles/home.css` + `client/src/styles/components.css` | Same values; `home.css` provides the header/footer theme and `components.css` adds the user dropdown styles |
| Contact page inline CSS | `client/src/styles/contact.css` | Same values; form rules are scoped under `.contact-form` |
| `Images/` | `client/public/Images/` | Copied without changes |

What this means:

- No colour, font, shadow, size, layout or animation was redesigned.
- All original assets (product PNGs, banners, icons, videos) are reused.
- Header, footer, hero banner, sliders, category cards, forms, buttons, cart modal and dashboard keep the same visual language.
- Only class names were namespaced where the old multipage app relied on separate stylesheets that would conflict in a React SPA.

---

## 2. Tech stack

| Layer | Technology |
| --- | --- |
| Database | MongoDB + Mongoose |
| Backend | Node.js + Express |
| Frontend | React 18 + Vite |
| Routing | React Router DOM |
| Auth | JWT + bcryptjs |
| HTTP client | Axios |
| Styling | Original PHP project CSS (unchanged values) |

---

## 3. Implemented working features

- User registration with hashed passwords.
- User login with JWT authentication.
- Session restore using `GET /api/auth/me`.
- Logout from the header and dashboard.
- Home page with the original hero, category cards and featured product sliders.
- Product categories: iPhone, Mac, iPad and Apple Watch.
- Product data stored in MongoDB and served by the API (no more hardcoded PHP/HTML products).
- "All products" page.
- Add to cart from featured sliders and category pages.
- Out-of-stock products show a badge, cannot be added to the cart, and are rejected at checkout.
- Cart badge and cart modal with remove item, quantity and total.
- Checkout with shipping form, order summary, 18% tax and free shipping.
- Server-side order validation and total calculation.
- Order confirmation page.
- Dashboard showing the logged-in user's orders and a downloadable text bill.
- Contact form that saves messages in MongoDB.
- Auto-seeding of the product catalogue on server start.
- Admin panel at `/admin` for managing users and products with full create, read, update and delete operations.
- Default admin account seeded on server start (`admin@gmail.com` / `aadi123`).
- Production build serving: Express can serve the built React app.

---

## 4. Basic working process

### Customer flow

1. The customer opens the store at `http://localhost:5173`.
2. They browse the home page, featured sliders or category pages.
3. To buy, they create an account at `/register` and then log in at `/login`.
4. Products are added to the cart by clicking the cart icon on any product card.
5. The cart badge updates and the cart modal shows items, quantities and the total.
6. Clicking **Proceed to Checkout** opens `/checkout`.
7. The customer enters shipping information (pre-filled from their profile when logged in).
8. **Final Submit** sends the cart and shipping details to the API.
9. The server looks up each product in MongoDB, recalculates subtotal + 18% tax, creates the order and returns an order number.
10. The cart is cleared and the confirmation page is shown.
11. The order appears under **Dashboard → My Orders**, where the customer can download a bill.
12. The contact page saves messages in the database instead of only showing a JavaScript alert.

### Admin flow

1. Open `/login` and sign in with the admin account (`admin@gmail.com` / `aadi123`).
2. Admin logins are redirected to `/admin`; the header user menu also shows an **Admin Panel** link.
3. The **Users** tab lists every account and supports create, edit and delete.
4. The **Products** tab lists the full catalogue and supports create, edit and delete.
5. User forms manage profile details, role (`user` / `admin`) and passwords.
6. Product forms manage SKU, name, category, price, image path, specs, stock status, category visibility, featured type and display order.
7. Unchecking **In stock** marks a product as out of stock; it remains visible in the store with an **Out of Stock** badge and its cart action is disabled.
8. An admin cannot delete or demote their own account, and the last admin account is protected.

### System flow

```text
React (Vite dev server)
        |
        |  Axios requests to /api
        v
Express API (Node.js)
        |
        |  Mongoose models
        v
MongoDB (apple_store database)
```

Authentication flow:

```text
Register -> bcrypt hash -> User collection
Login    -> verify hash -> sign JWT -> browser stores token
Requests -> Authorization: Bearer <token>
Server   -> verify JWT -> allow protected route
```

Order flow:

```text
Cart (localStorage)
   -> POST /api/orders
   -> product IDs validated against MongoDB
   -> prices/tax/total calculated on the server
   -> Order saved
   -> response with order number
   -> cart cleared + confirmation page
```

---

## 5. PHP to MERN mapping

| Original PHP implementation | MERN implementation |
| --- | --- |
| `index.php` login page | `pages/Login.jsx` at `/login` |
| `process_login.php` + MySQL query | `POST /api/auth/login` + JWT |
| `registration.html` | `pages/Register.jsx` at `/register` |
| `process_registration.php` | `POST /api/auth/register` + bcrypt + Mongoose |
| `registration_success.html` | `pages/RegisterSuccess.jsx` |
| PHP sessions | JWT stored in `localStorage` |
| `logout.php` | Client-side logout in `AuthContext` |
| `db_connection.php` (MySQL) | `server/config/db.js` (MongoDB) |
| `shop.php` | `pages/Home.jsx` |
| `iphone.php`, `mac.php`, `ipad.php`, `watch.php` | One `pages/CategoryPage.jsx` driven by the products API |
| Hardcoded product HTML | `Product` collection + `server/data/products.js` + seed |
| `all.php` (empty page) | `pages/AllProducts.jsx` |
| `checkout.php` + `JS/checkout.js` | `pages/Checkout.jsx` + `POST /api/orders` |
| Contact page JavaScript-only success | `pages/Contact.jsx` + `POST /api/contact` |
| `dashboard.php` | `pages/Dashboard.jsx` + `GET /api/orders/mine` |
| No admin panel in the original PHP project | `pages/AdminDashboard.jsx` + `/api/admin/*` (new feature) |
| `Header&Footer/header.php` | `components/SiteHeader.jsx` |
| `Header&Footer/footer.php` | `components/SiteFooter.jsx` |
| `JS/home.js` sliders + cart | `components/ProductSlider.jsx` + `CartContext` |

---

## 6. Project structure

```text
mern/
├── client/
│   ├── public/
│   │   └── Images/                  # original images and videos
│   ├── src/
│   │   ├── components/
│   │   │   ├── CartModal.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductSlider.jsx
│   │   │   ├── SiteFooter.jsx
│   │   │   ├── SiteHeader.jsx
│   │   │   └── TopBar.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CartContext.jsx
│   │   ├── hooks/
│   │   │   ├── useBootstrap.js
│   │   │   └── usePageTitle.js
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AllProducts.jsx
│   │   │   ├── CategoryPage.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── OrderSuccess.jsx
│   │   │   ├── Register.jsx
│   │   │   └── RegisterSuccess.jsx
│   │   ├── styles/                  # original CSS theme
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── utils.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/db.js
│   ├── data/products.js             # catalogue migrated from PHP pages
│   ├── middleware/auth.js
│   ├── models/
│   │   ├── Contact.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── admin.js
│   │   ├── auth.js
│   │   ├── contact.js
│   │   ├── orders.js
│   │   └── products.js
│   ├── seed.js
│   ├── seedAdmin.js
│   ├── seedProducts.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

---

## 7. Setup and run

### Prerequisites

- Node.js 18 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection string

### Install

```bash
cd mern
npm install
npm run install-all
```

### Configure the server

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/apple_store
JWT_SECRET=replace-this-with-a-long-random-secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Seed products

Products are seeded automatically when the server starts. You can also run:

```bash
npm run seed
```

The seed uses SKUs and upserts, so restarting the server does not duplicate products.

### Admin account

The server creates the default admin account on startup if it does not already exist:

| Field | Value |
| --- | --- |
| URL | `/login` then `/admin` |
| Email | `admin@gmail.com` |
| Password | `aadi123` |

You can override the defaults with `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables, or change the password from the admin panel after logging in.

### Run in development

```bash
npm run dev
```

- React app: `http://localhost:5173`
- API: `http://localhost:5001`
- Health check: `http://localhost:5001/api/health`

Vite proxies `/api` requests to the Express server, so no extra client environment variable is needed for local development.

### Production build

```bash
npm run build
```

Set `NODE_ENV=production` in `server/.env`, then:

```bash
npm start
```

Express will serve the built files from `client/dist` and handle API routes.

---

## 8. Environment variables

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Express server port | `5001` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/apple_store` |
| `JWT_SECRET` | Secret used to sign login tokens | long random string |
| `CLIENT_URL` | Allowed frontend origin(s), comma-separated | `http://localhost:5173` |
| `NODE_ENV` | Set to `production` when serving the built client | `development` |
| `ADMIN_EMAIL` | Optional default admin email | `admin@gmail.com` |
| `ADMIN_PASSWORD` | Optional default admin password | `aadi123` |

---

## 9. API reference

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Login and receive JWT |
| GET | `/api/auth/me` | Bearer token | Current user profile |
| GET | `/api/products` | No | Category products (`?category=iphone`) |
| GET | `/api/products/featured` | No | Featured mobile and laptop sliders |
| POST | `/api/orders` | Optional Bearer | Place an order |
| GET | `/api/orders/mine` | Bearer token | Logged-in user's orders |
| POST | `/api/contact` | No | Save a contact message |
| GET | `/api/admin/users` | Admin Bearer | List all users |
| POST | `/api/admin/users` | Admin Bearer | Create a user |
| PUT | `/api/admin/users/:id` | Admin Bearer | Update a user |
| DELETE | `/api/admin/users/:id` | Admin Bearer | Delete a user |
| GET | `/api/admin/products` | Admin Bearer | List the complete product catalogue |
| POST | `/api/admin/products` | Admin Bearer | Create a product |
| PUT | `/api/admin/products/:id` | Admin Bearer | Update a product |
| DELETE | `/api/admin/products/:id` | Admin Bearer | Delete a product |

Example login request:

```bash
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"secret123"}'
```

Example order request:

```bash
curl -X POST http://localhost:5001/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "items": [{ "productId": "<mongo-product-id>", "quantity": 1 }],
    "shipping": {
      "fullName": "Test User",
      "email": "user@example.com",
      "phone": "9876543210",
      "address": "1 Main Street",
      "pincode": "233001",
      "paymentMethod": "COD"
    }
  }'
```

---

## 10. Frontend routes

| Route | Page |
| --- | --- |
| `/` | Home / shop |
| `/login` | Login |
| `/register` | Registration |
| `/register/success` | Registration success |
| `/iphone` | iPhone category |
| `/mac` | Mac category |
| `/ipad` | iPad category |
| `/watch` | Apple Watch category |
| `/all` | All products |
| `/checkout` | Checkout |
| `/order-success` | Order confirmation |
| `/contact` | Contact |
| `/dashboard` | User dashboard (protected) |
| `/admin` | Admin dashboard for users and products (admin only) |

---

## 11. Data models

- **User**: full name, email (unique), mobile number, shipping address, gender, pincode, hashed password, role (`user` or `admin`).
- **Product**: SKU, name, price, image path, category, specs, category visibility, stock status, featured type, display order.
- **Order**: order number, optional user reference, item snapshots, shipping details, subtotal, tax, total, status.
- **Contact**: name, email, phone, subject, message.

---

## 12. Notes and limitations

- Prices and product names were migrated exactly from the original PHP pages, including placeholder prices from the original project.
- Cash on Delivery is the only checkout method, matching the original screen.
- The search and wishlist icons remain decorative, as they were in the PHP version.
- The admin panel is a new addition; the original PHP project did not include one.
- The default admin password (`aadi123`) is for local development. Change it before exposing the app publicly.
- Admin API routes return `403` for non-admin tokens, and the last admin account cannot be deleted or demoted.
- Cart data is stored in browser `localStorage` (same behaviour as the original `home.js` cart) and is validated again on the server when an order is placed.
- The original PHP project remains in the parent directory and is not modified.

---

## 13. Credits

All storefront imagery, banners, icons, videos and CSS theme values belong to the original Apple Store project this MERN edition was converted from.
# AppleStrore_MERN
