const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// MongoDB ulanishi
async function connectToMongoDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/plan");
        console.log("✅ MongoDB ga muvaffaqiyatli ulandik");
        return true;
    } catch (error) {
        console.log("❌ MongoDB ulanish xatosi:", error.message);
        return false;
    }
}

// Routes
app.get("/", async (req, res) => {
    const isConnected = await connectToMongoDB();
    
    if (isConnected) {
        res.send("<h1>✅ Server va MongoDB ishlayapti!</h1>");
    } else {
        res.send("<h1>⚠️ Server ishlayapti, lekin MongoDB ulanmadi</h1>");
    }
});

app.get("/author", (req, res) => {
    res.send("<h1>👤 Author: Begzodbek</h1>");
});

// Server ishga tushishi
app.listen(PORT, () => {
    console.log(`✅ Server ${PORT} portda ishga tushdi!`);
    console.log(`🌐 http://localhost:${PORT}`);
});