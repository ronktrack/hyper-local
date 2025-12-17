const monogoose = require("mongoose");

const MONGO_URL = process.env.MONGO_URL ||
  "mongodb+srv://ronakkansagra18_db_user:2UIgjONSMYVOd4pt@cluster0.cucmbfe.mongodb.net/";

async function database() {
  await monogoose
    .connect(MONGO_URL)
    .then(() => {
      console.log("Database connected successfully");
    })
    .catch((err) => {
      console.log("Database connection failed", err);
    });
}

module.exports = { database };

// 2UIgjONSMYVOd4pt
// ronakkansagra18_db_user