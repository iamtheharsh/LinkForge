const mongoose = require("mongoose")
const urlSchema = new mongoose.Schema({
    shortId : {
        type : String,
        unique : true,
        required : true
    },
    redirectURL : {
        type : String,
        required : true
    },
    qrCodeURL : {
        type : String
    },
    expiresAt : {
        type : Date
    },
    totalClicks : {
        type : Number,
        default : 0
    },
    visitedHistory : [{ timestamp : {type : Number}}],
    
}, { timestamps: true });

const URL = mongoose.model("URL",urlSchema);
module.exports = URL; 