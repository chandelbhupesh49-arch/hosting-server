import express from "express";
import path from "path";
import helmet from "helmet";
import cors from "cors";
import {getAssets} from "./getAssets.js";

const app = express();

app.use(helmet());
app.use(cors());

const PUBLIC_DATA_DIR = path.resolve("storage");

app.use(
    "/data",
    express.static(PUBLIC_DATA_DIR, {
        index: false,          // don't serve folder index pages
        dotfiles: "deny",      // block hidden files like .env
        maxAge: "1h",          // caching (optional)
    })
);

app.get("/",(req,res)=>{
    res.send(`running`)
})

app.get("/assets",async (req,res)=>{
    const obj = await getAssets();
    res.send(obj);
}
)

app.listen(3000, () => console.log("Server running"));