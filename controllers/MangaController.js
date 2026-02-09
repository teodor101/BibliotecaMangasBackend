import Manga from "../models/Manga.js";

const mangaController = {
    create: async (req, res) => {
        try {
            const manga = await Manga.create(req.body);
            res.status(201).json(manga);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    },

    getAll: async (req, res) => {
        try {
            const mangas = await Manga.find();
            res.status(200).json(mangas);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },
};

export default mangaController;
