const { Post, Comment, Like } = require("../models");

exports.createPost = async (req, res) => {
  try {
    const post = await Post.create(req.body); // Body contains title, desc, UserId
    res.json(post);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.commentOnPost = async (req, res) => {
  try {
    const { id } = req.params; // PostId
    const { text, UserId } = req.body;
    const comment = await Comment.create({ text, UserId, PostId: id });
    res.json(comment);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const { id } = req.params; // PostId
    const { UserId } = req.body;

    // Check if like exists
    const existingLike = await Like.findOne({ where: { PostId: id, UserId } });

    if (existingLike) {
      await existingLike.destroy(); // Unlike
      res.json({ status: "unliked" });
    } else {
      await Like.create({ PostId: id, UserId }); // Like
      res.json({ status: "liked" });
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
