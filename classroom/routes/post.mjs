import express from "express";
const router = express.Router();

// Index - matches: GET http://localhost:3000/posts
router.get("/", (req, res) => {
    res.send("get for users"); // You can change this text to "get for posts"
});

// Show - matches: GET http://localhost:3000/posts/:id
router.get("/:id", (req, res) => {
    res.send("get for post id");
});

// Create - matches: POST http://localhost:3000/posts
router.post("/", (req, res) => {
    res.send("post for posts");
});

// Delete - matches: DELETE http://localhost:3000/posts/:id
router.delete("/:id", (req, res) => {
    res.send("delete for post id");
});

export default router;
