require("dotenv").config();

const connectDB = require("./config/db");
const Post = require("./model/Post");
const User = require("./model/User");

const seedPosts = async () => {
  try {
    // Connect first
    await connectDB();

    // Now fetch users
    const users = await User.find().select("_id");

    if (users.length === 0) {
      throw new Error("Please seed users first");
    }

    const posts = [];

    for (let i = 1; i <= 500; i++) {
      const randomUser =
        users[Math.floor(Math.random() * users.length)];

      posts.push({
        userId: randomUser._id,
        caption: `This is Instagram post ${i}`,
        imageURL: `https://picsum.photos/seed/${i}/500/500`,
        createdAt: new Date(Date.now() - i * 60000)
      });
    }

    await Post.insertMany(posts);

    console.log("500 posts created successfully");

  } catch (error) {
    console.error("Seed error:", error);
  } finally {
    const mongoose = require("mongoose");
    await mongoose.disconnect();
  }
};

seedPosts();