import mongoose from "mongoose";

const PageSchema = new mongoose.Schema(
    {
        pageNumber: { type: Number, required: true },
        imageUrl: { type: String, required: true },
    },
    { _id: false }
);

const ChapterSchema = new mongoose.Schema(
    {
        mangaId: { type: mongoose.Schema.Types.ObjectId, ref: "Manga", required: true },
        number: { type: Number, required: true },
        title: { type: String, default: "" },
        pages: { type: [PageSchema], default: [] },
    },
    { timestamps: true }
);

ChapterSchema.index({ mangaId: 1, number: 1 }, { unique: true });
const Chapter = mongoose.model("Chapter", ChapterSchema);
export default Chapter; 