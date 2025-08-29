
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createPost, getPosts, getPost, likePost, commentPost } = require('../controllers/postController');


router.post('/', auth, createPost);
router.get('/', getPosts);
router.get('/:id', getPost);
router.put('/:id/like', auth, likePost);
router.post('/:id/comment', auth, commentPost);


module.exports = router;