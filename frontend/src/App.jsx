import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState({ titulo: "", contenido: "" });

  useEffect(() => {
    obtenerPosts();
  }, []);

  const obtenerPosts = async () => {
    const res = await axios.get("http://localhost:5000/api/posts");
    setPosts(res.data);
  };

  const manejarSubmit = async (e) => {
    e.preventDefault();
    if (editando) {
      await axios.put(
        `http://localhost:5000/api/posts/${editando.id}`,
        formData
      );
      setEditando(null);
    } else {
      await axios.post("http://localhost:5000/api/posts", formData);
    }
    setFormData({ titulo: "", contenido: "" });
    obtenerPosts();
  };

  const editarPost = (post) => {
    setEditando(post);
    setFormData({ titulo: post.titulo, contenido: post.contenido });
  };

  const eliminarPost = async (id) => {
    await axios.delete(`http://localhost:5000/api/posts/${id}`);
    obtenerPosts();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8">
      <h1 className="text-3xl font-bold mb-8 text-blue-700">
        Mi Blog Simple con Vite
      </h1>
      <form
        onSubmit={manejarSubmit}
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-8 w-full max-w-md"
      >
        <input
          type="text"
          placeholder="Título"
          value={formData.titulo}
          onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
          required
          className="mb-4 w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <textarea
          placeholder="Contenido"
          value={formData.contenido}
          onChange={(e) =>
            setFormData({ ...formData, contenido: e.target.value })
          }
          required
          className="mb-4 w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className={`w-full py-2 px-4 rounded text-white font-semibold ${
            editando
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {editando ? "Actualizar" : "Crear Post"}
        </button>
      </form>

      <ul className="w-full max-w-2xl space-y-6">
        {posts.map((post) => (
          <li
            key={post.id}
            className="bg-white shadow rounded p-6 flex flex-col gap-2"
          >
            <h3 className="text-xl font-bold text-gray-800">{post.titulo}</h3>
            <p className="text-gray-700">{post.contenido}</p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => editarPost(post)}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-1 rounded"
              >
                Editar
              </button>
              <button
                onClick={() => eliminarPost(post.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
