const express = require("express");
const cors = require('cors');
require('dotenv').config();
const mongoose = require('mongoose');
const postModel = require("./postModel");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log(`db Connected Successfully`))
    .catch((err) => console.log(`Something Went Wrong`, err))

app.get("/", (req, res) => {
    res.send("Blog Project Backend is running");
})

// create blog post
app.post("/posts", async (req, res) => {
    const { title, description, author } = req.body
    try {
        const postData = await postModel.create({ title, description, author })
        res.status(201).json(postData);
    } catch (error) {
        res.status(500).json({ message: "Error creating post", error: error.message })
    }
})

//get all blog posts
app.get("/posts", async (req, res) => {
    try {
        const postData = await postModel.find().select("-createdAt -updatedAt -__v");
        res.status(200).json(postData)
    } catch (error) {
        res.status(500).json({ message: "Error fetching post", error: error.message })
    }
})

//get single post
app.get("/posts/:id", async (req, res) => {
    // const {id}=req.params;
    const id = req.params.id;
    try {
        const singlePost = await postModel.findById(id).select("-createdAt -updatedAt -__v");
        res.status(200).json(singlePost);
    } catch (error) {
        res.status(500).json({ message: "Error fetching post", error: error.message })
    }
})

//delete single post
app.delete("/posts/:id", async (req, res) => {
    // const {id}=req.params
    const id = req.params.id;
    try {
        const singlePost = await postModel.findByIdAndDelete(id);
        if(!singlePost) return res.status(404).json({message:"Post not found"})
        
        res.status(200).json({message:"Post deleted Succeesfully"});
    } catch (error) {
        res.status(500).json({ message: "Error deleting post", error: error.message })
    }
})

//update single post
app.put("/posts/:id", async(req,res)=>{
    try {
        const postId=req.params.id;
        const {title, description, author}=req.body;

     const updatedPost=  await postModel.findByIdAndUpdate(
        postId,
        {title, description, author},
        {new:true}
    )
    res.status(200).json(updatedPost);        
    } catch (error) {
        res.status(500).json({ message: "Error updating post", error: error.message })
    }
})

app.listen(PORT, () => {
    console.log(`Server is Running on http://localhost:${PORT}`)
})