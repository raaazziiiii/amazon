# Glacé: E-commerce Clothing Platform

A full-stack online clothing store with a customer storefront, a separate admin panel, and a REST API backend.

## Live demo

- Storefront: https://amazon-glace-frontend.vercel.app/
- Admin panel: https://amazon-galce-admin.vercel.app/

## Features

- Browse products by category (Men, Women, Kids, Winter) with filters and sorting
- Product search
- Checkout with Stripe payments
- Two-tier login with JWT (customer and admin)
- Admin panel to manage products, with images stored on Cloudinary
- Email sending with Nodemailer

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT, bcrypt
- **Payments:** Stripe
- **Images:** Multer, Cloudinary
- **Email:** Nodemailer
- **Hosting:** Vercel

## Project structure

- `front-end/`: customer storefront
- `admin/`: admin panel
- `server/`: Express API

## Run it locally

1. Clone the repo and go inside it:
   `git clone https://github.com/raaazziiiii/amazon.git`
   `cd amazon`
2. Start the backend:
   `cd server`
   `npm install`
   `npm run dev`
3. In a new terminal, start the storefront:
   `cd front-end`
   `npm install`
   `npm run dev`
4. In another terminal, start the admin panel:
   `cd admin`
   `npm install`
   `npm run dev`

## Environment variables

Create a `.env` file inside `server/` (use your own values, and never commit it):

- `MONGO_URI`
- `JWT_SECRET`
- `STRIPE_SECRET_KEY`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `EMAIL_USER`
- `EMAIL_PASS`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `FRONTEND_URL` (optional, defaults to http://localhost:5177)
- `PORT` (optional, defaults to 4000)

Create a `.env` file inside `front-end/` and another inside `admin/`:

- `VITE_BACKEND_URL`

## What I learned

- Building and securing a REST API with JWT authentication
- Connecting Stripe payments and Cloudinary image uploads
- Fixing real deployment bugs on Vercel (for example, a Vite asset setting that broke images in production)

## Author

Raazi Deen: https://www.linkedin.com/in/raazi-deen-9b89b0370/
