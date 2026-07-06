import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import forumRoutes from './src/routes/forumRoutes.js';

dotenv.config();

const port = process.env.PORT || 3000;

const app = express();

app.use(express.json());

app.use('/forum', forumRoutes);

app.use((req, res) => {res.status(404).type('text/plain; charset=utf-8').send('Not Found')})

async function startServer() {
    try {
        // await mongoose.connect(process.env.MONGODB_URI, { TODO: add db
        //     dbName: process.env.DB_NAME
        // });
        // console.log("Connected to MongoDB");
        app.listen(port, () => console.log(`Listening on port ${port}. Press Ctrl+C to stop`));
    } catch (err) {
        console.log(`Failed to connect MongoDB: ${err}`);
    }
}

startServer();