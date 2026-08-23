import express from "express";
import Livro from "./models/Livro.js";


const app = express();
app.use(express.json())


app.get("/", (req, res) => {
    res.status(200).send("Curso de Express API");
});

app.get("/livros", async (req, res) => {
    const listaLivros = await Livro.find();
    res.status(200).json(listaLivros)
});

app.get("/livros/:id", async (req, res) => {
    const id = req.params.id;
    const livro = await Livro.findById(id)
    res.status(200).json(livro)
})

app.post("/livros", async (req, res) => {
    const livro = new Livro(req.body)
    await livro.save()
    res.status(201).send("Livro cadastrado com sucesso");
})

app.put("/livros/:id", async (req, res) => {
    const id = req.params.id;
    await Livro.findByIdAndUpdate(id, req.body);
    res.status(200).send("Livro atualizado com sucesso")
})

app.delete("/livros/:id", async (req, res) => {
    const id = req.params.id;
    await Livro.findByIdAndDelete(id);
    res.status(200).send(`Livro com id ${id} excluído com sucesso`);
})

export default app; 