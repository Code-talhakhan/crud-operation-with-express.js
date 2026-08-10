import express from 'express'

const router = express.Router()

let allposts = []

router.post('/post', (req, res, next) => {
    if (!req.body.title) {
        return res.status(400).send({
            message: "Title field cannot be empty"
        })
    }

    if (!req.body.description) {
        return res.status(400).send({
            message: "Description field cannot be empty"
        })
    }

    const NewPost = {
        title: req.body.title,
        description: req.body.description,
        id: new Date().getTime(),
    }

    allposts.unshift(NewPost)

    return res.status(201).send({
        message: "Post Created",
        data: NewPost
    })
});

router.get('/post', (req, res, next) => {
    res.status(200).send({
        message: "all posts fetched",
        data: allposts
    })
});

router.get('/post/:postId', (req, res, next) => {
    const postId = req.params.postId

    const post = allposts.find((singlepost) => singlepost.id == postId)

    if (!post) {
        return res.status(404).send({
            message: "post not found"
        })
    }

    res.status(200).send({
        message: "post fetched",
        data: post
    })
});

router.put('/post/:postId', (req, res, next) => {
    const postId = req.params.postId

    if (!req.body.title) {
        return res.status(400).send({
            message: "title is required"
        })
    }

    if (!req.body.description) {
        return res.status(400).send({
            message: "description is required"
        })
    }

    const post = allposts.find((singlepost) => singlepost.id == postId)

    if (!post) {
        return res.status(404).send({
            message: "post not found"
        })
    }

    allposts = allposts.map((singlepost) => {
        return singlepost.id == postId
            ? {
                ...singlepost,
                title: req.body.title,
                description: req.body.description,
            }
            : singlepost
    })

    return res.status(200).send({
        message: "post edited"
    })
});

router.delete('/post/:postId', (req, res, next) => {
    const postId = req.params.postId

    const post = allposts.find((singlepost) => singlepost.id == postId)

    if (!post) {
        return res.status(404).send({
            message: "post not found"
        })
    }

    allposts = allposts.filter((singlepost) => singlepost.id != postId)

    return res.status(200).send({
        message: "post deleted"
    })
});

export default router;