import express, { Request, Response } from "express";
import path from "path";
import Cliente from "./modelo/cliente";
import RepositorioClienteImpl from "./repositorio/impl/repositorio-cliente-impl";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

const repositorio = new RepositorioClienteImpl();

// Listar todos os clientes
app.get("/api/clientes", (_req: Request, res: Response) => {
  res.json(repositorio.listarTodos());
});

// Buscar cliente por ID
app.get("/api/clientes/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const cliente = repositorio.buscarPorId(id);

  if (!cliente) {
    res.status(404).json({ erro: "Cliente não encontrado." });
    return;
  }
  res.json(cliente);
});

// Cadastrar novo cliente
app.post("/api/clientes", (req: Request, res: Response) => {
  const { nome, email, anoNascimento } = req.body;

  if (!nome || !email || !anoNascimento) {
    res.status(400).json({ erro: "Preencha todos os campos obrigatórios." });
    return;
  }

  const clientes = repositorio.listarTodos();
  const novoId = clientes.length > 0 ? Math.max(...clientes.map((c) => c.id)) + 1 : 1;

  const novoCliente = new Cliente(novoId, nome.trim(), email.trim(), Number(anoNascimento));
  repositorio.salvar(novoCliente);

  res.status(201).json(novoCliente);
});

// Atualizar cliente
app.put("/api/clientes/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { nome, email, anoNascimento } = req.body;

  const existente = repositorio.buscarPorId(id);
  if (!existente) {
    res.status(404).json({ erro: "Cliente não encontrado." });
    return;
  }

  const clienteAtualizado = new Cliente(id, nome.trim(), email.trim(), Number(anoNascimento));
  repositorio.atualizar(id, clienteAtualizado);

  res.json(clienteAtualizado);
});

// Excluir cliente
app.delete("/api/clientes/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const existente = repositorio.buscarPorId(id);

  if (!existente) {
    res.status(404).json({ erro: "Cliente não encontrado." });
    return;
  }

  repositorio.excluir(id);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
