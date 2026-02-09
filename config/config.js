import mongoose from "mongoose";

import { MONGO_URI } from "./keys.js";

console.log(MONGO_URI);

const dbConnection = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Base de datos conectada con éxito");
  } catch (error) {
    console.error(error);
    throw new Error("Error a la hora de iniciar la base de datos");
  }
};

export {
  dbConnection,
};
