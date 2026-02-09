import express from "express"
const app = express();
const PORT = 8080;
import { dbConnection } from "./config/config.js"
import mangasRouter from "./routes/mangas.js";
import cors from "cors";

app.use(cors());
app.use(express.json())
app.use("/mangas", mangasRouter);

dbConnection()

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));