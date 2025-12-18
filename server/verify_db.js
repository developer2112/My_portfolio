const mongoose = require("mongoose");
require("dotenv").config({ path: "./m_portifoliodb.env" });

console.log("Attempting to connect with URI:", process.env.MONGO_URI ? "Found" : "Not Found");

if (!process.env.MONGO_URI) {
    console.error("MONGO_URI not found in env");
    process.exit(1);
}

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log("MongoDB connected successfully");
        process.exit(0);
    })
    .catch(err => {
        console.error("MongoDB connection failed:", err);
        process.exit(1);
    });

    