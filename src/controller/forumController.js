import * as service from "../service/forumService.js";

export const addPost = async (req, res) => {
    const post = await service.createPost(req.params.user, req.body)
    return res.status(201).json(post)
}

export const findPostById = async (req, res) => {
    try {
        const post = await service.findPostById(req.params.postId)
        return res.status(200).json(post)
    } catch (err) {
        return res.status(404).json({
            timestamp: new Date().toISOString(),
            status: 404,
            error: "Not Found",
            message: err.message,
            path: req.path
        })
    }
}

export const addLike = async (req, res) => {
    try {
        const post = await service.addLike(req.params.postId)
        return res.json(post)
    } catch (err) {
        return res.status(404).json({
            timestamp: new Date().toISOString(),
            status: 404,
            error: "Not Found",
            message: err.message,
            path: req.path
        })
    }
}

export const findPostsByAuthor = async (req, res) => {
    try {
        const posts = await service.findPostsByAuthor(req.params.user)
        return res.json(posts)
    } catch (err) {
        return res.status(404).json({
            timestamp: new Date().toISOString(),
            status: 404,
            error: "Not Found",
            message: err.message,
            path: req.path
        })
    }
}

export const addComment = async (req, res) => {
    try {
        const post = await service.addComment(req.params.postId)
        return res.json(post)
    } catch (err) {
        return res.status(404).json({
            timestamp: new Date().toISOString(),
            status: 404,
            error: "Not Found",
            message: err.message,
            path: req.path
        })
    }
}

export const deletePost = async (req, res) => {
    try {
        const post = await service.deletePost(req.params.postId)
        return res.status(204)
    } catch (err) {
        return res.status(404).json({
            timestamp: new Date().toISOString(),
            status: 404,
            error: "Not Found",
            message: err.message,
            path: req.path
        })
    }
}

export const findPostsByTags = async (req, res) => {
    let values = req.query.values;
    if (Array.isArray(values)) values = req.query.values.join(',');
    return res.json(await service.findPostsByTags(values))
}

export const findPostsByPeriod = async (req, res) => {
    const {dateFrom, dateTo} = req.query;
    return res.json(await service.findPostsByPeriod(dateFrom, dateTo))
}

export const updatePost = async (req, res) => {
    try {
        const post = await service.updatePost(req.params.postId, req.body)
        return res.json(post)
    } catch (err) {
        return res.status(404).json({
            timestamp: new Date().toISOString(),
            status: 404,
            error: "Not Found",
            message: err.message,
            path: req.path
        })
    }
}