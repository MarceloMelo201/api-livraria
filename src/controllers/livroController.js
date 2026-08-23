import LivroModel from "../models/Livro.js";

class LivroController {

    static listarLivros = async (req, res) => {
        const listaLivros = await LivroModel.find();
        res.status(200).json(listaLivros)
    }

    static cadastrarLivros = async (req, res) => {
        const livro = new LivroModel(req.body);
        await livro.save();
        res.status(201).send("Livro cadastrado com sucesso");
    }

    static atualizarLivros = async (req, res) => {
        const id = req.params.id;   
        await LivroModel.findByIdAndUpdate(id, req.body);
        res.status(200).send("Livro atualizado com sucesso")
    }

    static excluirLivros = async (req, res) => {
        const id = req.params.id;
        await LivroModel.findByIdAndDelete(id);
        res.status(200).send("Livro excluído com sucesso")
    }

    static listarLivroPorId = async (req, res) => {
        const id = req.params.id;
        const livro = await LivroModel.findById(id);
        res.status(200).json(livro)
    }
    
};  

export default LivroController;