require("dotenv").config();

const crypto = require("crypto");
const mongoose = require("mongoose");
const connectDB = require("./config/db");

const User = require("./models/User");
const Post = require("./models/Post");
const Session = require("./models/Session");

const CITIES = ["Delhi", "Mumbai", "Hyderabad", "Bengaluru", "Pune", "Chennai", "Kolkata"];
const GENDERS = ["male", "female", "other"];
const TAGS = ["javascript", "react", "nodejs", "mongodb", "express", "mern", "webdev"];

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

async function insertInBatches(Model, documents, batchSize = 5000) {
  for (let i = 0; i < documents.length; i += batchSize) {
    await Model.insertMany(documents.slice(i, i + batchSize), {
      ordered: false
    });
    console.log(`${Model.modelName}: inserted ${Math.min(i + batchSize, documents.length)} / ${documents.length}`);
  }
}

async function seed() {
  try {
    await connectDB();

    // Clear old seed data so rerunning this script does not create duplicates.
    await Promise.all([
      User.deleteMany({}),
      Post.deleteMany({}),
      Session.deleteMany({})
    ]);

    console.log("Generating 10,000 users...");
    const userDocs = Array.from({ length: 10000 }, (_, i) => ({
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      gender: pick(GENDERS),
      city: pick(CITIES),
      age: 18 + Math.floor(Math.random() * 48),
      isActive: Math.random() < 0.85
    }));

    await insertInBatches(User, userDocs, 5000);

    // Get only IDs; every generated post/session references a real user.
    const userIds = await User.find({}, { _id: 1 }).lean();

    console.log("Generating 50,000 posts...");
    const now = Date.now();
    const statuses = ["published", "draft", "archived"];

    const postDocs = Array.from({ length: 50000 }, (_, i) => {
      const hashtagCount = 1 + Math.floor(Math.random() * 3);
      const hashtags = [...new Set(
        Array.from({ length: hashtagCount }, () => pick(TAGS))
      )];

      return {
        userId: pick(userIds)._id,
        caption: `Sample Instagram post ${i + 1}`,
        hashtags,
        status: pick(statuses),
        likesCount: Math.floor(Math.random() * 10000),
        isDeleted: Math.random() < 0.05,
        // Spread timestamps across the last 50,000 minutes.
        createdAt: new Date(now - i * 60000),
        updatedAt: new Date(now - i * 60000)
      };
    });

    await insertInBatches(Post, postDocs, 5000);

    console.log("Generating 500 sessions...");
    const sessionDocs = Array.from({ length: 500 }, (_, i) => ({
      userId: pick(userIds)._id,
      token: crypto.randomBytes(32).toString("hex"),
      // Include both expired and future sessions for TTL testing.
      expiresAt: i < 50
        ? new Date(Date.now() - (i + 1) * 60000)
        : new Date(Date.now() + (i + 1) * 60 * 60 * 1000)
    }));

    await insertInBatches(Session, sessionDocs, 500);

    console.log("Seed completed: 10,000 users, 50,000 posts, 500 sessions.");
  } catch (error) {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
}

seed();
