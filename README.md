# Product Management System

This project is a full-stack Product Management application built with a separate frontend (Client) and backend (Server). It allows users to create, read, update, and delete (CRUD) products, with features for image uploading, filtering, sorting, and pagination.

## 🚀 Features

### Client-Side (Frontend)
- **Product Dashboard**: A responsive table view of all products with columns for text, image, price, and category.
- **Advanced Filtering**:
  - Search by Name or Description (Debounced).
  - Filter by Category.
  - Filter by Price Range (Min/Max).
- **Sorting**: Sort products by:
  - Newest First (Default).
  - Price: Low to High.
  - Price: High to Low.
- **Pagination**: Server-side pagination support.
- **Product Management**:
  - **Add Product**: Modal form with validation and image upload.
  - **Edit Product**: Pre-filled modal to update product details.
  - **Delete Product**: Confirmation dialog before deletion.
  - **View Product**: Dedicated modal to view full product details.
- **Feedback**: Loading states for better UX.

### Server-Side (Backend)
- **RESTful API**: Clean API endpoints for product management.
- **Database**: MongoDB with Mongoose ODM.
- **File Upload**: Image upload handling using `Multer`.
- **Validation**: Request data validation using `Joi`.
- **Querying**: Advanced querying capabilities including:
  - Regex-based search.
  - Price range filtering (`$gte`, `$lte`).
  - Dynamic sorting.

---

## 🛠 Tech Stack & Libraries

### Client (React + Vite)
- **Framework**: [React](https://reactjs.org/) (with TypeScript)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **UI Component Library**: [Material UI (MUI)](https://mui.com/)
  - `@mui/material`: Core components (Table, Dialog, TextField, Button, etc.)
  - `@mui/icons-material`: Icons (Edit, Delete, Visibility)
- **State Management & Data Fetching**: [Redux Toolkit](https://redux-toolkit.js.org/)
  - `RTK Query` (`createApi`): For caching and managing API requests (`apiSlice`).
- **Form Handling**:
  - `react-hook-form`: Efficient form state management.
  - `@hookform/resolvers`: Integration with validation libraries.
  - `yup`: Schema validation for forms.

### Server (Node.js + Express)
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) using `mongoose`.
- **Validation**: `joi` for request body validation.
- **File Uploads**: `multer` for handling `multipart/form-data`.
- **CORS**: `cors` middleware for cross-origin requests.

---

## 📚 API Documentation

Base URL: `http://localhost:5000/api`

### Products

#### 1. Get All Products
Retrieves a paginated list of products with optional filters and sorting.

- **Endpoint**: `GET /products`
- **Query Parameters**:
  - `page` (number, default: 1): The page number.
  - `limit` (number, default: 5): Number of items per page.
  - `search` (string): Search term for Name or Description (Case-insensitive).
  - `category` (string): Filter by category name (Regex match).
  - `minPrice` (number): Filter products with price greater than or equal to this value.
  - `maxPrice` (number): Filter products with price less than or equal to this value.
  - `sortBy` (string): Field to sort by (e.g., `createdAt`, `price`).
  - `sortOrder` (string): `asc` or `desc` (default: `desc`).

**Example Request**:
```http
GET /products?page=1&limit=5&category=Electronics&minPrice=100&sortBy=price&sortOrder=asc
```

#### 2. Get Single Product
Retrieves details of a specific product.

- **Endpoint**: `GET /products/:id`
- **Params**: `id` (Product ID)

#### 3. Create Product
Creates a new product with an image.

- **Endpoint**: `POST /products`
- **Content-Type**: `multipart/form-data`
- **Body**:
  - `name` (string, required)
  - `description` (string, required)
  - `price` (number, required)
  - `category` (string, required)
  - `image` (file, optional): Product image file.

#### 4. Update Product
Updates an existing product.

- **Endpoint**: `PUT /products/:id`
- **Content-Type**: `multipart/form-data`
- **Body**: (Any of the fields from Create Product)

#### 5. Delete Product
Removes a product from the database.

- **Endpoint**: `DELETE /products/:id`

---

## 📁 Key Components

### `ProductTable`
The main view component.
- Manages local state for filters (`search`, `category`, `price`, `sort`).
- Uses `useGetProductsQuery` to fetch data based on these filters.
- Debounces input to optimize API calls.
- Renders the product table and controls the modals.

### `ProductForm`
A reusable dialog component for both Creating and Editing products.
- Uses `react-hook-form` used with `yup` schema for validation.
- Handles `FormData` creation for file uploads.
- Mutation hooks `useAddProductMutation` and `useUpdateProductMutation` are used here.

### `ProductViewModal`
A read-only dialog to display product details elegantly.
- Shows the full image, description, and price.

---

## 🚀 Getting Started

### Prerequisites
- Node.js installed.
- MongoDB running locally or a connection string.

### Setup Server
```bash
cd server
npm install
npm run dev
```

### Setup Client
```bash
cd client
npm install
npm run dev
```
