import mongoose from "mongoose";

const MangaSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        author: { type: String, required: true, trim: true },
        genres: [{ type: String, trim: true }],
        synopsis: { type: String, default: "" },
        status: { type: String, enum: ["ongoing", "finished"], default: "ongoing" },
        coverUrl: { type: String, default: "" },
    },
    { timestamps: true }
);

const Manga = mongoose.model("Manga", MangaSchema);
export default Manga;