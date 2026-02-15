const products = require("../data/products");

const Product = require("../models/Product");

const resolvers = {
  Query: {
    products: async () => await Product.find({}),
    product: async (parent, args) => await Product.findById(args.id),
  },

  Mutation: {
    addProduct: async (parent, args) => {
      const newProduct = new Product({
        id: String(products.length + 1),
        name: args.name,
        price: args.price,
        category: args.category,
        inStock: args.inStock,
      });
      await newProduct.save();
      return newProduct;
    },

    deleteProduct: async (parent, args) => {
      const deleted = await Product.findByIdAndDelete(args.id);
      return !!deleted;
    },

    updateProduct: async (parent, { id, ...args }) => {
      const updatedProduct = await Product.findByIdAndUpdate(id, args, {
        new: true,
      });

      return updatedProduct;
    },
  },
};

module.exports = resolvers;
