const { gql } = require("graphql-tag");

const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    price: Float!
    category: String!
    inStock: Boolean!
  }

  type Query {
    products: [Product!]!
    product(id: ID!): Product
  }

  type Mutation {
    addProduct(
      name: String!
      price: Float!
      category: String!
      inStock: Boolean!
    ): Product!

    deleteProduct(id: ID!): Boolean!
    updateProduct(
      id: ID!
      name: String
      price: Float
      category: String
      inStock: Boolean
    ): Product
  }
`;

module.exports = typeDefs;
