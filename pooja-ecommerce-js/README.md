# 🕉 Pooja Manufacturing Co. — Next.js E-Commerce (JavaScript)

Full-featured e-commerce website built with **Next.js 14**, plain **JavaScript (.js)**, and **Tailwind CSS**. No TypeScript.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

```bash
# Build for production
npm run build
npm start
```

---

## 📁 Project Structure

```
pooja-ecommerce-js/
├── app/
│   ├── layout.js              ← Root layout (Navbar, Footer, Cart)
│   ├── page.js                ← Homepage
│   ├── globals.css            ← Global styles & animations
│   ├── not-found.js           ← 404 page
│   ├── products/
│   │   ├── page.js            ← Product listing with search & filters
│   │   └── [id]/page.js       ← Product detail page
│   ├── cart/page.js           ← Shopping cart
│   ├── checkout/page.js       ← 3-step checkout
│   ├── wishlist/page.js       ← Wishlist
│   ├── contact/page.js        ← Contact form
│   ├── about/page.js          ← About us
│   └── blog/page.js           ← Blog articles
├── components/
│   ├── Navbar.js              ← Sticky navbar with cart count
│   ├── Footer.js              ← Footer with links & contact info
│   ├── ProductCard.js         ← Reusable product card
│   ├── HeroBanner.js          ← Sliding promo banner
│   └── FloatingCTA.js         ← WhatsApp + newsletter popup
└── lib/
    └── store.js               ← Product data + Cart context
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🛒 Cart | Add/remove/qty, coupon `POOJA10` for 10% off |
| 🔍 Product Filter | By category, price, rating, live search |
| 📦 Product Detail | Gallery, qty picker, related products |
| 💳 Checkout | Address → Payment (UPI/Card/COD) → Confirm |
| ❤️ Wishlist | Save & move to cart |
| 📞 Contact | Form with success state |
| 📖 Blog | Article listing |
| 📱 WhatsApp | Floating chat button |
| 📩 Newsletter | Popup subscription |
| 📱 Responsive | Mobile-first design |

---

## 🎨 Design

- **Colors**: Deep maroon, saffron orange, gold, warm cream
- **Fonts**: Cormorant Garamond (display), DM Sans (body)
- **Style**: Premium Indian spiritual aesthetic

---

## 🔧 Customization

**Update company info** → `components/Footer.js` and `app/contact/page.js`

**Add products** → `lib/store.js` (add to the `products` array)

**Change colors** → `tailwind.config.js`

---

## 📦 Tech Stack

- Next.js 14 (App Router)
- JavaScript (no TypeScript)
- Tailwind CSS
- Lucide React (icons)
- React Context + useReducer (cart state)

---

## 🌐 Deploy on Vercel (Free)

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Click Deploy ✅

---

*🙏 Made with devotion for Pooja Manufacturing Co., Akola, Maharashtra*
