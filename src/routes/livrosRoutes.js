import express from "express";
import LivroController from "../controllers/livroController.js";

const router = express.Router();

router.get("/", LivroController.listarLivros);
router.post("/", LivroController.cadastrarLivros);
router.put("/:id", LivroController.atualizarLivros);
router.delete("/:id", LivroController.excluirLivros);
router.get("/:id", LivroController.listarLivroPorId);

export default router;