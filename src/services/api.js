import axios from 'axios';

const API_BASE_URL = 'https://api.restful-api.dev/objects';

// Crear instancia de axios con configuración base
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Servicio para manejar todas las operaciones CRUD
const apiService = {
  // GET - Obtener todos los objetos
  getAllObjects: async () => {
    try {
      const response = await api.get('');
      return response.data;
    } catch (error) {
      console.error('Error al obtener objetos:', error);
      throw error;
    }
  },

  // GET - Obtener un objeto específico por ID
  getObjectById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al obtener objeto con ID ${id}:`, error);
      throw error;
    }
  },

  // POST - Crear un nuevo objeto
  createObject: async (objectData) => {
    try {
      const response = await api.post('', objectData);
      return response.data;
    } catch (error) {
      console.error('Error al crear objeto:', error);
      throw error;
    }
  },

  // PUT - Actualizar un objeto existente
  updateObject: async (id, objectData) => {
    try {
      const response = await api.put(`/${id}`, objectData);
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar objeto con ID ${id}:`, error);
      throw error;
    }
  },

  // DELETE - Eliminar un objeto
  deleteObject: async (id) => {
    try {
      const response = await api.delete(`/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al eliminar objeto con ID ${id}:`, error);
      throw error;
    }
  },
};

export { apiService };
export default apiService;