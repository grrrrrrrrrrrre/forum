import {Router} from "express";
import {
    addComment, addLike,
    addPost, deletePost,
    findPostById, findPostsByAuthor,
    findPostsByPeriod, findPostsByTags
} from "../controller/forumController.js";

const router = Router();

router.post('/post/:user', addPost)
router.get('/post/:postId', findPostById)
router.patch('/post/:postId/like', addLike)
router.get('/post/author/:user', findPostsByAuthor)
router.patch('/post/:postId/comment/:commenter', addComment)
router.delete('/post/:postId', deletePost)
router.get('/posts/tags', findPostsByTags)
router.get('/posts/period', findPostsByPeriod)
router.patch('/post/:postId', addPost)

export default router;