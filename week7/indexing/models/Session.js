const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    token: { type: String, required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true },
);
const Session = mongoose.model("session", sessionSchema);
async function createIndex() {
  await Session.collection.createIndex(
    {
      expiresAt: 1,
    },
    { expireAfterSeconds: 0 },
  );
  
}
createIndex();

module.exports = Session;
