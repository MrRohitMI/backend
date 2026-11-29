const express = require("express");
const app = express();
const connectDb = require("./config/db");
const User = require("./model/User");
const Post = require("./model/Post");
connectDb();

app.get("/api/users", async (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  const skip = (page - 1) * limit;
  const totalUsers = await User.countDocuments();
  const totalPages = Math.ceil(totalUsers / limit);
  const user = await User.find().skip(skip).limit(limit);
  res.status(201).json({
    data: user,
    totalUsers: totalUsers,
    totalPages: totalPages,
    curentPage: page,
  });
});

app.get("/api/posts", async (req, res) => {
  const { cursor, limit = 50 } = req.query;
    const postsLimit = await Post.find(cursor ? { _id: { $gt: cursor }} : {})
      .sort({ _id: -1 })
      .limit(limit + 1);
    const hasMore = postsLimit.length > limit;
  const posts = await Post.find(cursor ? { _id: { $gt: cursor } } : {})
    .sort({ _id: 1 })
    .limit(Number(limit));
  res.status(201).json({
    data: posts,
    nextCursor: posts.at(-1)?._id || null,
    hasMore:hasMore
  });
});
app.listen(8000, () => {
  console.log("server is running on port 8000");
});
