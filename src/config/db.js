import dns from "node:dns";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

// En local, algunos resolvers no resuelven el registro SRV de Atlas.
// Render bloquea 1.1.1.1 y 8.8.8.8, así que allí se usa el DNS de la plataforma.
if (!process.env.RENDER) {
  dns.setServers(["1.1.1.1", "8.8.8.8"]);
}

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("Falta la variable MONGODB_URI");
    }

    await mongoose.connect(process.env.MONGODB_URI);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

export default connectDB;
