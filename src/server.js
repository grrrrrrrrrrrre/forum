import express from 'express';
import mongoose from 'mongoose';
import forumRoutes from './routes/forum.routes.js';
import config from "./config/config.js";
import errorHandler from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());

app.use('/forum', forumRoutes);

app.use(errorHandler)

app.use((req, res) => {res.status(404).type('text/plain; charset=utf-8').send('Not Found')})

const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri, config.mongodb.db);
        console.log("Connected to MongoDB");
    } catch (err) {
        console.log(`Failed to connect MongoDB: ${err}`);
    }
}

async function startServer() {
        await connectDB()
        app.listen(config.port, () => console.log(`Listening on port ${config.port}. Press Ctrl+C to stop`));
}

startServer();