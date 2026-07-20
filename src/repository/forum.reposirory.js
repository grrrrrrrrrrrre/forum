import Post from "../model/post.model.js";

export const createPost = async (postData) => Post.create(postData)

export const findPostById = async (postId) => Post.findById(postId).exec();

export const addLike = async (postId) => Post.findByIdAndUpdate(
    postId,
    { $inc: { likes: 1 }}, {ReturnDocument: 'after'})
    .exec();

export const findPostsByAuthor = async (author) => {
    console.log(author)
    return Post.find({author: new RegExp(`${author}$`, 'i')}).exec()
};

export const addComment = async (postId, content) => Post.findByIdAndUpdate(
    postId, {$push: {comments: content}}, {returnDocument: 'after'}
).exec();

export const deletePost = async (postId) => Post.findByIdAndDelete(postId).exec();

export const findPostsByTags = async (tags) => {
    const tagsRegex = tags.map(tag => new RegExp(`^${tag}$`, 'i'));
    return Post.find({tags: {$in: tagsRegex}})
};

export const findPostsByPeriod = async (dateFrom, dateTo) => Post.find({
    dateCreated: { $gte: dateFrom, $lte: dateTo}
}).exec();

export const updatePost = async (postId, newData) => {
    const newTags = newData.tags ?? [];
    delete newData.tags;
    const data = {...newData, $addToSet: {newTags}};
    return Post.findByIdAndUpdate(postId, data, {ReturnDocument: 'after'}).exec();
}
