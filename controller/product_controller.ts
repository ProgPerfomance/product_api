const Product = require("../db/product_model");
//@ts-ignore
import express from 'express'
class ProductController {

    static async getProducts(req: Request, res){
        const list = await Product.find();
        res.send(list);
    }

    static async getProductById(req, res){
        const id = req.params.id;
        const list = await Product.findOne({_id: id});
        res.send(list);
    }


    static async createProduct(req: Request, res){

        const data =  req.body;
        await Product.create(data);
        console.log(data);
        res.send("OK");
    }

    static async updateProduct(req, res) {
        const id = req.params.id;
        const data =  req.body;
        await Product.updateOne({_id: id}, {
            "name": data.name,
            "price": data.price,
        });
        res.send("OK");
    }

    static async deleteProduct(req, res){

        const id =req.params.id;

        await Product.deleteOne({_id: id});
        res.send("DELETED");

    }

}
export default ProductController;