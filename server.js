import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());


connectDB();

app.get("/", (req, res) => res.send("API is running..."));
app.use("/api/products", productRoutes);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});


app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
