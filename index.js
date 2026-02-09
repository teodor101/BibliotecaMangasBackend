import express from "express"
const app = express();
const PORT = 8080;
import { dbConnection } from "./config/config.js"
import mangasRouter from "./routes/mangas.js";

app.use(express.json())
app.use("/mangas", mangasRouter);

dbConnection()

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));