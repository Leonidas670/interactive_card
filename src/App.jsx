import axios from "axios";
import Card from "./componnets/Card"
import { useEffect, useState } from "react";

export default function App() {
  const [tarjetas, setTarjetas] = useState([]);
  const [popupData, setpopupData] = useState(null);
  const [formData, setFormData] = useState({ imagen: "", titulo: "", descripcion: "" });
  const [editId, setEditId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false); // control del modal

  // Cargar datos
  useEffect(() => {
    cargarTarjetas();
  }, []);

  const cargarTarjetas = () => {
    axios
      .get("http://localhost:3001/tarjetas")
      .then((res) => setTarjetas(res.data))
      .catch((err) => console.error("Error al cargar las tarjetas", err));
  };

  // Manejar cambios del form
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Guardar tarjeta (crear o editar)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      axios.put(`http://localhost:3001/tarjetas/${editId}`, formData).then(() => {
        cargarTarjetas();
        resetForm();
      });
    } else {
      axios.post("http://localhost:3001/tarjetas", formData).then(() => {
        cargarTarjetas();
        resetForm();
      });
    }
  };

  // Resetear form
  const resetForm = () => {
    setFormData({ imagen: "", titulo: "", descripcion: "" });
    setEditId(null);
    setIsFormOpen(false);
  };

  // Eliminar tarjeta
  const eliminarTarjeta = (id) => {
    axios.delete(`http://localhost:3001/tarjetas/${id}`).then(() => cargarTarjetas());
  };

  // Cargar datos para editar
  const editarTarjeta = (tarjeta) => {
    setFormData(tarjeta);
    setEditId(tarjeta.id);
    setIsFormOpen(true);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 relative">
      <h1 className="text-2xl font-bold mb-6 text-center">GALERÍA DE IMÁGENES</h1>

      {/* BOTÓN FLOTANTE + */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-6 right-6 bg-green-500 text-white text-3xl w-14 h-14 rounded-full shadow-lg hover:bg-green-600 flex items-center justify-center"
      >
        +
      </button>

      {/* GALERÍA */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {tarjetas.map((tarjeta) => (
          <div key={tarjeta.id} className="relative">
            <Card {...tarjeta} onClick={() => setpopupData(tarjeta)} />
            <div className="flex justify-between mt-2">
              <button
                onClick={() => editarTarjeta(tarjeta)}
                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
              >
                Editar
              </button>
              <button
                onClick={() => eliminarTarjeta(tarjeta.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL FORM */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg relative w-full max-w-md">
            <button
              onClick={resetForm}
              className="absolute top-2 right-3 text-gray-600 hover:text-gray-800 text-2xl font-bold"
            >
              &times;
            </button>

            <h2 className="text-xl font-bold mb-4 text-center">
              {editId ? "Editar Tarjeta" : "Nueva Tarjeta"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                name="imagen"
                placeholder="URL de la imagen"
                value={formData.imagen}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <input
                type="text"
                name="titulo"
                placeholder="Título"
                value={formData.titulo}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <textarea
                name="descripcion"
                placeholder="Descripción"
                value={formData.descripcion}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                required
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                {editId ? "Actualizar" : "Agregar"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* POPUP DETALLE */}
      {popupData && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg relative max-w-lg animate-fadeIn">
            <button
              onClick={() => setpopupData(null)}
              className="absolute top-2 right-3 text-gray-600 hover:text-gray-800 text-2xl font-bold"
            >
              &times;
            </button>
            <img
              className="w-full h-60 object-cover rounded"
              src={popupData.imagen}
              alt={popupData.titulo}
            />
            <h2 className="mt-4 text-xl font-bold">{popupData.titulo}</h2>
            <p className="text-gray-700 mt-2">{popupData.descripcion}</p>
          </div>
        </div>
      )}
    </div>
  );
}