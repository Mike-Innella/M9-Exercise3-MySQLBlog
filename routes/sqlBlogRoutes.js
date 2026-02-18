const express = require("express");
const sqlBlogController = require("../controllers/sqlBlogController");

const router = express.Router();

router.post("/posts", sqlBlogController.createPost);
router.post("/posts/:id/comment", sqlBlogController.commentOnPost);
router.post("/posts/:id/like", sqlBlogController.likePost);

module.exports = router;
