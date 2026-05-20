import express from 'express';
import { PORT } from './config.js'
import { sequelize } from './db.js';

import "./models/Game.js"

import gameRoutes from './routes/games.routes.js'

const app = express();

try {
    app.use(express.json())
    app.listen(PORT);
    app.use(gameRoutes);

    await sequelize.sync();

    console.log(`Server listening on port ${PORT}`)


} catch (error) {
    console.log(`There was an error on initialization`)
}