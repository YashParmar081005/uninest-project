
const mongoose = require('mongoose');


const PostSchema = new mongoose.Schema({
title: { type: String, required: true },
body: { type: String },
author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
tags: [{ type: String }],
likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
comments: [
{
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
text: { type: String },
createdAt: { type: Date, default: Date.now }
}
],
image: { type: String },
eventDate: { type: Date } // optional for events
}, { timestamps: true });


module.exports = mongoose.model('Post', PostSchema);