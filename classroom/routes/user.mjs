import express from "express";
const router = express.Router();

// Index - matches: GET http://localhost:3000/users
router.get("/", (req, res) => {
    res.send("get for users");
});

// Show - matches: GET http://localhost:3000/users/123
router.get("/:id", (req, res) => {
    res.send("get for users id");
});

// Post - matches: POST http://localhost:3000/users
router.post("/", (req, res) => {
    res.send("post for users");
});

// Delete - matches: DELETE http://localhost:3000/users/123
router.delete("/:id", (req, res) => {
    res.send("delete for users id");
});

export default router;
