import { Router } from "express";
import { culinaryService } from "../services/culinaryService";
import { tourismService, cultureService, eventService, chatService } from "../services/appServices";

const router = Router();

// Culinary
router.get("/culinary", async (req, res) => {
    const data = await culinaryService.getAll();
    res.json(data);
});

// Tourism
router.get("/tourism", async (req, res) => {
    const data = await tourismService.getAll();
    res.json(data);
});

router.get("/tourism/:id", async (req, res) => {
    const data = await tourismService.getById(req.params.id);
    if (!data) { res.status(404).json({ error: "Not found" }); return; }
    res.json(data);
});

// Culture
router.get("/culture", async (req, res) => {
    const data = await cultureService.getAll();
    res.json(data);
});

router.get("/culture/:id", async (req, res) => {
    const data = await cultureService.getById(req.params.id);
    if (!data) { res.status(404).json({ error: "Not found" }); return; }
    res.json(data);
});

// Events
router.get("/events", async (req, res) => {
    const data = await eventService.getAll();
    res.json(data);
});

router.get("/events/:id", async (req, res) => {
    const data = await eventService.getById(req.params.id);
    if (!data) { res.status(404).json({ error: "Not found" }); return; }
    res.json(data);
});

// Chat
router.post("/chat", async (req, res) => {
    const { message } = req.body;
    if (!message) {
        res.status(400).json({ error: "Message is required" });
        return;
    }
    const response = await chatService.processMessage(message);
    res.json(response);
});

export default router;
