import { Router } from 'express';
import { Game } from '../models/Game.js';

const router = Router();

router.get("/games", async (req, res) => {
    const games = await Game.findAll();
    res.json(games);
});

router.get("/games/:id", async (req, res) => {
    const { id } = req.params;
    const games = await Game.findByPk(id);
    res.json(games);
});

router.post("/games", async (req, res) => {
    const {
        title,
        genre,
        gameMode,
        rating,
        platform,
        price,
        image,
        description
    } = req.body;

    const newGame = await Game.create({
        title,
        genre,
        gameMode,
        rating,
        platform,
        price,
        image,
        description
    });
    res.json(newGame);
});

router.put("/games/:id", async (req, res) => {

    const { id } = req.params;

    const {
        title,
        genre,
        gameMode,
        rating,
        platform,
        price,
        image,
        description
    } = req.body;

    const game = await Game.findByPk(id);

    await game.update({
        title,
        genre,
        gameMode,
        rating,
        platform,
        price,
        image,
        description
    });

    await game.save();

    res.json(game);
});

router.delete("/games/:id", async (req, res) => {
    const { id } = req.params;
    const game = await Game.findByPk(id);

    await game.destroy();
    res.send(`Juego con id: ${id} eliminado exitosamente`);
});

export default router;