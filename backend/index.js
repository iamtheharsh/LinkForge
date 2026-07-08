const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const connectDB = require("./connect");
const urlRoute = require("./routes/url");
const URL = require("./models/url");

const app = express();
const port = 8001;

// Ensure public/qrcodes directory exists for static file serving
const qrCodesDir = path.join(__dirname, "public", "qrcodes");
if (!fs.existsSync(qrCodesDir)) {
    fs.mkdirSync(qrCodesDir, { recursive: true });
}

app.use(cors());
app.use(express.json());
app.use("/url", urlRoute);
app.use("/qr", express.static(qrCodesDir));

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOne({ shortId });
    
    if (!entry) {
        return res.status(404).send("Short URL not found");
    }

    // Check expiration
    if (entry.expiresAt && new Date() > entry.expiresAt) {
        return res.status(410).send("This link has expired.");
    }
    
    // Update analytics
    await URL.updateOne({
        shortId
    }, {
        $inc: { totalClicks: 1 },
        $push: {
            visitedHistory: {
                timestamp: Date.now(),
            },
        },
    });
    
    res.redirect(entry.redirectURL);
});



connectDB("mongodb+srv://harshdhansinghpatel_db_user:dXjs8b6rIhIXYzaa@cluster0.04jqfol.mongodb.net/").then(()=>{
    console.log("MongoDB connected");
}).catch((err)=>{
    console.log("MongoDB connection failed",err);
});

app.listen(port,()=>{
 console.log(`Server started on port ${port}`)   
})

// mongodb+srv://harshdhansinghpatel_db_user:dXjs8b6rIhIXYzaa@cluster0.04jqfol.mongodb.net/