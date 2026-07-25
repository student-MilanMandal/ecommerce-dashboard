# 🛒 E-Mart — Enterprise E-Commerce Admin Dashboard

An enterprise-grade, highly responsive, and production-ready **E-Commerce Administration Platform** built with **React.js**, **React Router v7**, **Tailwind CSS**, and **Axios**.

This project provides a comprehensive suite of e-commerce management tools for managing store catalog, stock inventory, customer orders, customer profiles, coupon promotions, reviews, sales analytics, and security settings.

> **Developer Note:** Authored and architected by **Milan Mandal**. Designed with a clean **API-Ready Service Layer** for seamless future integration with a **MERN (MongoDB, Express, React, Node.js) Backend**.

---

## 🌟 Executive Overview & Highlights

- **⚡ Lightning-Fast Performance:** Powered by Vite, React 19, and Tailwind CSS engine.
- **🎨 State-of-the-Art UX/UI:** Curated color palettes, dark/light theme switching, responsive layouts, and print-ready PDF reporting.
- **🛡️ Enterprise Security & Auth:** Protected routes, persistent authentication, admin password updates with localStorage fallback.
- **📊 Real-Time Operations Hub:** Live dashboard metrics, low-stock warning triggers, activity audit logs, and notification drawers.
- **🔌 Backend Ready Architecture:** Service-oriented architecture with decoupled API services (`src/services/api.js`), allowing instant backend connection without UI refactoring.

---

## 🚀 Complete Feature Breakdown

### 1. 📊 Dashboard & Real-Time Analytics
- **KPI Metrics:** Revenue total, active catalog count, out-of-stock count, and total orders.
- **Low Stock Replenishment Hub:** Quick (+5 / +20 unit) stock injection for items nearing exhaustion.
- **Category Valuation Breakdown:** Interactive category distribution with direct catalog routing.
- **Recent Admin Activity Audit Log:** Audit tracking of admin actions (stock updates, product creation, status updates).

### 2. 📦 Product & Inventory Management
- **Catalog Management:** Complete CRUD (Create, Read, Update, Delete) with search, SKU filtering, category filtering, stock status filtering, and grid/table view modes.
- **Category Control:** Custom categories with icon badges, item counts, valuation metrics, and duplicate prevention.
- **Brand Management:** Partner brand profiles, logos, description bios, and website links.
- **Stock Audit & Inventory Control:** Real-time stock status (In Stock, Low Stock ≤5, Out of Stock = 0).

### 3. 🛒 Sales & Customer Operations
- **Order Management:** Full list of customer orders with fulfillment status toggles (Pending, Processing, Shipped, Delivered, Cancelled) and payment status badges.
- **Customer Directory:** Buyer profiles, lifetime spend, total orders count, contact email & phone.
- **Customer Review Moderation:** Ratings review system with 1-click Approve / Reject moderation.
- **Coupons & Discount Engine:** Create and manage promo codes (percentage or fixed discounts) with minimum order spend requirements and expiration rules.

### 4. 📈 Reports & Marketing
- **Analytics View:** Monthly revenue trends, order velocity metrics, and sales charts.
- **Official Print PDF & CSV Export:** Export Monthly Sales Reports, Inventory Audits, and Customer Registers to clean, unstyled printable PDFs or formatted CSV downloads.
- **Banner Management:** Homepage hero banners, subtitle text, and promo imagery.

### 5. ⚙️ System Settings & Security
- **Notification Drawer:** Real-time notifications for low stock alerts and new orders with "Mark All Read" and "Clear All" controls.
- **RBAC & User Team Management:** Admin team management with role scopes (Super Admin, Catalog Manager, Support Agent).
- **Security & Password Manager:** Update admin security password with persistent authentication checks.
- **Theme Engine:** Instant dark/light mode toggle with preference persistence.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | React 19, JSX, React Hooks |
| **Routing** | React Router DOM v7 (Protected & Nested Routes) |
| **State Management** | React Context API + Redux Toolkit (`@reduxjs/toolkit`) |
| **Styling Engine** | Tailwind CSS, Custom Dark Mode CSS Variables |
| **HTTP Client** | Axios (API Service Architecture) |
| **UI Icons & Toasts** | Lucide React, React Icons, React Toastify |
| **Build & Bundler** | Vite 8 |

---

## 📂 Project Architecture & Folder Tree

```text
d:\ecommerce-dashboard\
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/              # Logo assets, background imagery
│   │   ├── loginImage.jpeg
│   │   └── wmremove-transformed.jpeg
│   ├── components/          # Reusable UI Modules & Dialogs
│   │   ├── categories/      # Category Card & Modal UI
│   │   ├── common/          # CustomCursor, AppLoader, StatCard, SearchFilterBar, Toast
│   │   ├── layout/          # MainLayout, Sidebar, Topbar, Header
│   │   ├── modals/          # ProductModal, ProfileModal, ConfirmModal
│   │   └── products/        # ProductCard & Grid Components
│   ├── context/             # React Context Providers
│   │   ├── AuthContext.jsx       # Authentication & Security State
│   │   ├── ProductContext.jsx    # Products, Orders, Categories & Activity State
│   │   ├── ThemeContext.jsx      # Dark/Light Theme Engine
│   │   └── ToastContext.jsx      # Global Toast Notification Provider
│   ├── pages/               # Application Pages & Route Views
│   │   ├── Analytics.jsx         # Revenue & Sales Reports
│   │   ├── Banners.jsx           # Storefront Banners
│   │   ├── Brands.jsx            # Partner Brand Management
│   │   ├── Categories.jsx        # Category Hierarchy
│   │   ├── Coupons.jsx           # Promo Codes & Discounts
│   │   ├── Customers.jsx         # Buyer Directory
│   │   ├── Dashboard.jsx         # Main Overview Dashboard
│   │   ├── Login.jsx             # Admin Sign-in & Authentication
│   │   ├── NotFound.jsx          # 404 Error Page Fallback
│   │   ├── Notifications.jsx     # Notifications Center
│   │   ├── Orders.jsx            # Order Processing & Fulfillment
│   │   ├── Products.jsx          # Product Catalog CRUD
│   │   ├── Profile.jsx           # Admin Profile Page
│   │   ├── Reports.jsx           # CSV & Print PDF Report Generator
│   │   ├── Reviews.jsx           # Review Moderation
│   │   ├── Settings.jsx          # Store & Security Settings
│   │   └── Users.jsx             # Team & RBAC Management
│   ├── routes/              # Protected Route Wrapping & Nav Routing
│   │   ├── AppRoutes.jsx
│   │   └── ProtectedRoute.jsx
│   ├── services/            # Centralized API Service Layer (MERN Ready)
│   │   └── api.js
│   ├── utils/               # CSV Exporters & Currency Formatters
│   │   ├── exportCSV.js
│   │   └── formatters.js
│   ├── App.jsx              # Core Component Root
│   ├── main.jsx             # React DOM Mounting Root
│   └── index.css            # Base Styles & Print Media Rules
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚡ How to Run Locally

### 1. Prerequisites
- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn**

### 2. Install Dependencies
```bash
cd ecommerce-dashboard
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 4. Build for Production
```bash
npm run build
```

---

## 🔌 Future MERN Backend Integration Guide

The frontend application has been specifically engineered so that connecting a **Node.js + Express + MongoDB** backend requires **zero changes** to UI components or page layouts.

### Steps to Connect Your Backend:

1. Open `src/services/api.js`.
2. Replace `BASE_URL` with your live API server URL:
   ```javascript
   const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
   ```
3. All CRUD functions in `api.js` (`fetchProducts`, `createProduct`, `updateProductApi`, `deleteProductApi`) are already asynchronous (`async/await`) and return clean Promises matching standard RESTful response bodies:
   - `GET /api/products` ➔ Returns Array of Products
   - `POST /api/products` ➔ Creates new product document
   - `PUT /api/products/:id` ➔ Updates product document
   - `DELETE /api/products/:id` ➔ Deletes product document

---

## 📝 Developer Sign-Off

- **Author:** Milan Mandal
- **Code Status:** Production Ready, Clean Human Code Standards Approved.
