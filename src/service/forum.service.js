import * as repository from "../repository/forum.reposirory.js";

export const createPost = async (author, data) => {
    const tags = [...new Set(data.tags)];
    return await repository.createPost({author,...data, tags});
};

export const getPostById = async (postId) => {
    const post = await repository.findPostById(postId);
    if (!post) throw new Error(`Post with id:${postId} not found`);
    return post;
}

export const addLike = async (postId) => {
    const post = await repository.addLike(postId);
    if (!post) throw new Error(`Post with id:${postId} not found`);
    return post;
};

export const getPostsByAuthor = async (author) => await repository.findPostsByAuthor(author);

export const addComment = async (postId, commenter, message) => {
    const post = await repository.findPostById(postId);
    if (!post) throw new Error(`Post with id:${postId} not found`);
    await repository.addComment(postId, {user: commenter, message})
};

export const deletePost = async (postId) => {
    const post = await repository.deletePost(postId);
    if (!post) throw new Error(`Post with id:${postId} not found`);
    return post;
}

export const getPostsByTags = async (tags) => {
    const tagsArray = tags.split(',').map(tag => tag.trim());
    return await repository.findPostsByTags(tagsArray);
};

export const getPostsByPeriod = async (dateFrom, dateTo) => await repository.findPostsByPeriod(dateFrom, dateTo);

export const updatePost = async (postId, data) => {
    const post = await repository.updatePost(postId, data);
    if (!post) throw new Error(`Post with id:${postId} not found`);
    return post;
};
