import express from "express";
import livros from "./routes/livrosRoutes.js";

const app = express();
app.use(express.json())
app.use("/livros", livros);


app.get("/", (req, res) => {
    res.status(200).send("Curso de Express API");
});

export default app; 