import express from "express";
import mangaController from "../controllers/MangaController.js";

const router = express.Router();
const { create, getAll } = mangaController;

router.post("/", create);
router.get("/", getAll);

export default router;
