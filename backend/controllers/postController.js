
const Post = require('../../models/Post');


const createPost = async (req, res) => {
try {
const { title, body, tags, image, eventDate } = req.body;
const post = await Post.create({ title, body, tags, image, eventDate, author: req.user.id });
res.status(201).json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


const getPosts = async (req, res) => {
try {
const posts = await Post.find().populate('author', 'name email avatar').sort({ createdAt: -1 });
res.json(posts);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


const getPost = async (req, res) => {
try {
const post = await Post.findById(req.params.id).populate('author', 'name email avatar');
if (!post) return res.status(404).json({ message: 'Post not found' });
res.json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


const likePost = async (req, res) => {
try {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Post not found' });


const already = post.likes.find(l => l.toString() === req.user.id);
if (already) {
post.likes = post.likes.filter(l => l.toString() !== req.user.id);
} else {
post.likes.push(req.user.id);
}
await post.save();
res.json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


const commentPost = async (req, res) => {
try {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Post not found' });


const comment = { user: req.user.id, text: req.body.text };
post.comments.unshift(comment);
await post.save();
res.json(post);
} catch (err) {
console.error(err);
res.status(500).json({ message: 'Server error' });
}
};


module.exports = { createPost, getPosts, getPost, likePost, commentPost };