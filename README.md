# Products REST App

Test assignment: React application for working with products via REST API.

## 🚀 Tech stack

- React + TypeScript
- Vite
- React Router
- Mantine (UI, modals, forms)
- REST API: https://fakestoreapi.com
- Architecture: Feature-Sliced Design (FSD)

## 📦 Features

### Authentication
- `/login` page with simple local auth
- Only `admin` login is accepted
- `/products` page is protected
- Logout functionality

### Products page
- Products list with cards
- Search by product title
- Sorting by price (ascending / descending)
- Pagination
- Add product (modal form)
- Edit product (modal form)
- Client-side validation
- Error handling with notifications

### UX
- Responsive grid
- Consistent card layout
- Modal-based editing
- Loading states

## ⚠️ Important note about API

This project uses **Fake Store API**, which is a public mock API.

- `POST` and `PUT` requests return successful responses
- Data is **not persisted** on the server
- After page reload, products are fetched again from the API

This behavior is expected and handled correctly in the application.

## 🧱 Project structure (FSD)

