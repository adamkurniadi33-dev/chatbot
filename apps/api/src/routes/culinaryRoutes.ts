import { Router } from "express";
import { culinaryService } from "../services/culinaryService";

const router = Router();

router.get("/", async (req, res) => {
    try {
        const spots = await culinaryService.getAll();
        res.json(spots);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            res.status(400).json({ error: "Invalid ID" });
            return;
        }
        const spot = await culinaryService.getById(id);
        if (!spot) {
            res.status(404).json({ error: "Not found" });
            return;
        }
        res.json(spot);
    } catch (error) {
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;
