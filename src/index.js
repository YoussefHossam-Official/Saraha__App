import * as dotenv from "dotenv";
import pathth from "node:path";
dotenv.config({ path: pathth.join("./src/config/.env.dev") });
import bootstab from "./app.controller.js";
 bootstab()