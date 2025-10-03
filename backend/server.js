const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let posts = []; // Array en memoria

// GET: Obtener todos los posts
app.get("/api/posts", (req, res) => {
  res.json(posts);
});

// POST: Crear un post
app.post("/api/posts", (req, res) => {
  const nuevoPost = {
    id: Date.now(),
    titulo: req.body.titulo,
    contenido: req.body.contenido,
  };
  posts.push(nuevoPost);
  res.json(nuevoPost);
});

// PUT: Editar un post por ID
app.put("/api/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  if (index !== -1) {
    posts[index] = {
      ...posts[index],
      titulo: req.body.titulo,
      contenido: req.body.contenido,
    };
    res.json(posts[index]);
  } else {
    res.status(404).json({ error: "Post no encontrado" });
  }
});

// DELETE: Eliminar un post por ID
app.delete("/api/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  posts = posts.filter((p) => p.id !== id);
  res.json({ mensaje: "Post eliminado" });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
