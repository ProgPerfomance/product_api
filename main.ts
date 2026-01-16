// @ts-ignore
import express from 'express'
import connectDB from "./services/mongo_services";
import ProductController from "./controller/product_controller";
const Product = require('./db/product_model')

const app = express()
const PORT = 3000


async function startServer() {
    app.use(express.json())
    app.get("/products", ProductController.getProducts);
    app.get("/products/:id", ProductController.getProductById);
    app.post("/products", ProductController.createProduct);
    app.put("/products/:id", ProductController.updateProduct);
    app.delete("/products/:id", ProductController.deleteProduct);

    app.listen(PORT, () => {})
    await connectDB();
}

startServer();
