import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: true,
    },
    // Bonus: Category field
    category: {
      type: String,
      default: "General",
    },
  },
  { timestamps: true } // Bonus: adds createdAt & updatedAt
);

const Product = mongoose.model("Product", productSchema);

export default Product;
