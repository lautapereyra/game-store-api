import { Router } from 'express';

const router = Router();

router.get("/games/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Obteniendo juego con id: ${id}`);
});

router.post("/games", (req, res) => {
    const { id } = req.params;
    res.send(`Creando libro`);
});

router.put("/games/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Actualizando el juego con id: ${id}`);
});
router.delete("/games/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Borrando el juego con id: ${id}`);
});

export default router;