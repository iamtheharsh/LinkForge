const { nanoid } = require("nanoid");
const path = require("path");
const QRCode = require("qrcode");
const URL = require("../models/url");

async function handleGenerateNewShortUrl(req, res) {
    const body = req.body;
    if (!body.url) return res.status(400).json({ error: "URL is required" });
    
    const shortId = nanoid(8);
    
    // 1. Calculate Expiration
    let expiresAt = null;
    if (body.expiresIn && body.expiresIn !== "never") {
        const now = Date.now();
        switch (body.expiresIn) {
            case "1h":
                expiresAt = new Date(now + 60 * 60 * 1000);
                break;
            case "1d":
                expiresAt = new Date(now + 24 * 60 * 60 * 1000);
                break;
            case "7d":
                expiresAt = new Date(now + 7 * 24 * 60 * 60 * 1000);
                break;
            case "30d":
                expiresAt = new Date(now + 30 * 24 * 60 * 60 * 1000);
                break;
            default:
                // Try parsing custom date string
                const customDate = new Date(body.expiresIn);
                if (isNaN(customDate.getTime())) {
                    return res.status(400).json({ error: "Invalid expiration format. Use '1h', '1d', '7d', '30d', 'never', or a valid ISO Date string." });
                }
                expiresAt = customDate;
        }
    }

    // 2. Generate QR Code
    const host = req.get('host');
    const protocol = req.protocol;
    const shortURL = `${protocol}://${host}/${shortId}`;
    const qrCodeURL = `${protocol}://${host}/qr/${shortId}.png`;
    
    const filePath = path.join(__dirname, "..", "public", "qrcodes", `${shortId}.png`);
    
    try {
        await QRCode.toFile(filePath, shortURL);
    } catch (err) {
        console.error("QR Code generation failed:", err);
        return res.status(500).json({ error: "Failed to generate QR Code" });
    }

    // 3. Save to MongoDB
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        qrCodeURL: qrCodeURL,
        expiresAt: expiresAt,
        totalClicks: 0,
        visitedHistory: [],
    });

    return res.json({ 
        shortURL, 
        qrCode: qrCodeURL, 
        expiresAt: expiresAt ? expiresAt.toISOString() : null 
    });
}

async function handleGetAnalytics(req, res){
    const shortId = req.params.shortId;
    const entry = await URL.findOne({shortId});
    if (!entry) return res.status(404).json({ error: "Short URL not found" });
    return res.json({ 
        totalClicks : entry.totalClicks, 
        expiresAt: entry.expiresAt,
        qrCodeURL: entry.qrCodeURL,
        createdAt: entry.createdAt,
        analytics : entry.visitedHistory 
    });
}   

module.exports = {handleGenerateNewShortUrl, handleGetAnalytics}