# Node GraphQL API

A simple GraphQL API built with Apollo Server and Node.js, connected to MongoDB using Mongoose.

## Features

- Apollo GraphQL server
- MongoDB connection with Mongoose
- Product CRUD operations via GraphQL:
  - Get all products
  - Get product by ID
  - Add product
  - Update product
  - Delete product
- Environment-based configuration with `.env`

## Tech Stack

- Node.js
- Apollo Server (`@apollo/server`)
- GraphQL
- Mongoose
- Nodemon

## Project Structure

```text
src/
  data/
    products.js
  database/
    db.js
  graphql/
    schema.js
    resolvers.js
  models/
    Product.js
  server.js
```

## Prerequisites

- Node.js 18+
- npm
- MongoDB Atlas cluster (or local MongoDB)

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=4000
MONGO_URL=mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority
```

Notes:
- If your password contains special characters (`@`, `:`, `/`, etc.), URL-encode it.
- In MongoDB Atlas, allow your IP in **Network Access**.

## Run the Project

Development mode:

```bash
npm run dev
```

Start script:

```bash
npm start
```

Server runs at:

- `http://localhost:4000/`

## GraphQL API

### Product type

```graphql
type Product {
  id: ID!
  name: String!
  price: Float!
  category: String!
  inStock: Boolean!
}
```

### Queries

```graphql
products: [Product!]!
product(id: ID!): Product
```

### Mutations

```graphql
addProduct(name: String!, price: Float!, category: String!, inStock: Boolean!): Product!
deleteProduct(id: ID!): Boolean!
updateProduct(id: ID!, name: String, price: Float, category: String, inStock: Boolean): Product
```

## Example Queries and Mutations

Get all products:

```graphql
query {
  products {
    id
    name
    price
    category
    inStock
  }
}
```

Get product by ID:

```graphql
query {
  product(id: "<product_id>") {
    id
    name
    price
    category
    inStock
  }
}
```

Add product:

```graphql
mutation {
  addProduct(
    name: "Keyboard"
    price: 89.99
    category: "Electronics"
    inStock: true
  ) {
    id
    name
    price
  }
}
```

Update product:

```graphql
mutation {
  updateProduct(
    id: "<product_id>"
    price: 79.99
    inStock: false
  ) {
    id
    name
    price
    inStock
  }
}
```

Delete product:

```graphql
mutation {
  deleteProduct(id: "<product_id>")
}
```

## Troubleshooting

- `EADDRINUSE` on port `4000`:
  - Another process is using the port. Stop it or change `PORT` in `.env`.
- `querySrv ECONNREFUSED`:
  - DNS/SRV resolution issue. Check your DNS settings and Atlas connection string.
- Authentication/connection issues:
  - Verify `MONGO_URL`, database user credentials, and Atlas IP whitelist.
