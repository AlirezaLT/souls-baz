import express from "express"
const app = express();
import path, { dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import dotenv from "dotenv/config"
import router from "./backend/router/router.js"
const port = process.env.PORT

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "frontend")))

app.use("/", router)

app.listen(port, () => {
    console.log(`server is runnig on PORT:${port} `)
})