const express = require('express');
const app = express();
const port = 8000;
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");

app.use(methodOverride("_method"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

let instagramPosts = [
    {
        id: uuidv4(),   
        username: 'john_doe',
         image: 'https://picsum.photos/200?random=1',
        caption: 'Enjoying the sunny day!',     
        comments: [
            { id: uuidv4(), username: 'jane_doe', text: 'Looks fun!' },
            { id: uuidv4(), username: 'user123', text: 'Wish I was there!' }    
        ]
    },
    {
        id: uuidv4(),
        username: 'jane_doe',
        image: 'https://picsum.photos/200?random=2',      
        caption: 'Had a great weekend!',
        comments: [
            { id: uuidv4(), username: 'john_doe', text: 'Glad to hear!' },  
            { id: uuidv4(), username: 'user123', text: 'Looks amazing!' }
        ]
    }
];  

app.get('/posts', (req, res) => {
    res.render('index.ejs', { instagramPosts });
});

app.get('/posts/new', (req, res) => {
    res.render('new.ejs');
});

app.post('/posts', (req, res) => {
    const { username, image, caption, comment, commentUsername } = req.body;

    const newPost = {
        id: uuidv4(),
        username,
        image,
        caption,

        comments: comment && commentUsername
            ? [{
                id: uuidv4(),
                username: commentUsername,
                text: comment
            }]
            : []
    };

    instagramPosts.push(newPost);

    res.redirect('/posts');
});

app.get('/posts/:id', (req, res) => {
    const { id } = req.params;
    const post = instagramPosts.find(p => p.id === id); 
    if (post) {
        res.render('show.ejs', { post });
    } else {
        res.status(404).send('Post not found');
    }   
});

app.get('/posts/:id/edit', (req, res) => {
    const { id } = req.params;

    const post = instagramPosts.find(p => p.id === id);

    if (post) {
        res.render('edit.ejs', { post });
    } else {
        res.status(404).send('Post not found');
    }
});

app.put('/posts/:id', (req, res) => {
    const { id } = req.params;
    const { username, image, caption, comment, commentUsername } = req.body;
    const post = instagramPosts.find(p => p.id === id); 
    if (post) {
        post.username = username;
        post.image = image;
        post.caption = caption;
        if (comment && commentUsername) {
            post.comments.push({
                id: uuidv4(),
                username: commentUsername,
                text: comment
            });
        }
        res.redirect(`/posts`);
    } else {
        res.status(404).send('Post not found');
    }   
});

app.delete('/posts/:id', (req, res) => {
    const { id } = req.params;
    instagramPosts = instagramPosts.filter(p => p.id !== id);
    res.redirect('/posts');
});

