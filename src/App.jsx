import React, { useState, useEffect } from 'react';
import './App.css';
import './styles/globals.css';
import './styles/Layout.css';
import { apiService } from './services/api';
import ObjectList from './components/ObjectList';
import ObjectForm from './components/ObjectForm';

function App() {
  const [objects, setObjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingObject, setEditingObject] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');

  // Filtrar objetos basado en el término de búsqueda
  const filteredObjects = objects.filter(obj => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      obj.name?.toLowerCase().includes(searchLower) ||
      obj.data?.color?.toLowerCase().includes(searchLower) ||
      obj.data?.capacity?.toString().toLowerCase().includes(searchLower) ||
      JSON.stringify(obj.data).toLowerCase().includes(searchLower)
    );
  });

  // Cargar objetos al montar el componente
  useEffect(() => {
    loadObjects();
  }, []);

  // Función para cargar todos los objetos
  const loadObjects = async () => {
    try {
      setLoading(true);
      const data = await apiService.getAllObjects();
      setObjects(data);
    } catch (error) {
      console.error('Error al cargar objetos:', error);
    } finally {
      setLoading(false);
    }
  };



  // Función para crear un nuevo objeto
  const handleCreateObject = async (objectData) => {
    try {
      const newObject = await apiService.createObject(objectData);
      setObjects(prev => [...prev, newObject]);
      setShowForm(false);
    } catch (error) {
      console.error('Error al crear objeto:', error);
    }
  };

  // Función para editar un objeto
  const handleEditObject = (object) => {
    // Verificar si es un objeto de ejemplo que no se puede editar
    if (object.id <= 13) {
      return;
    }
    
    setEditingObject(object);
    setShowForm(true);
  };

  // Función para actualizar un objeto
  const handleUpdateObject = async (objectData) => {
    try {
      console.log('Actualizando objeto:', editingObject.id, objectData);
      const updatedObject = await apiService.updateObject(editingObject.id, objectData);
      console.log('Objeto actualizado:', updatedObject);
      setObjects(prev => 
        prev.map(obj => obj.id === editingObject.id ? updatedObject : obj)
      );
      setShowForm(false);
      setEditingObject(null);
    } catch (error) {
      console.error('Error al actualizar objeto:', error);
    }
  };

  // Función para eliminar un objeto
  const handleDeleteObject = async (id) => {
    // Verificar si es un objeto de ejemplo que no se puede eliminar
    if (id <= 13) {
      return;
    }

    if (window.confirm('¿Estás seguro de que quieres eliminar este objeto?')) {
      try {
        console.log('Eliminando objeto con ID:', id);
        await apiService.deleteObject(id);
        setObjects(prev => prev.filter(obj => obj.id !== id));
      } catch (error) {
        console.error('Error al eliminar objeto:', error);
      }
    }
  };

  // Función para cancelar formulario
  const handleCancelForm = () => {
    setShowForm(false);
    setEditingObject(null);
  };

  // Función para manejar el envío del formulario
  const handleFormSubmit = (objectData) => {
    if (editingObject) {
      return handleUpdateObject(objectData);
    } else {
      return handleCreateObject(objectData);
    }
  };

  return (
    <div className="app-container">
      {/* Header estilo Amazon */}
      <header className="amazon-header">
        <div className="header-content">
          <a href="#" className="amazon-logo">ObjectStore</a>
          
          <div className="search-container">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Buscar objetos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-button">🔍</button>
          </div>

          <div className="header-actions">
            <button 
              className="add-button"
              onClick={() => setShowForm(true)}
            >
              ➕ Agregar
            </button>
          </div>
        </div>
      </header>





      {/* Main Content */}
      <main className="main-content">
        {/* Content */}
        <section className="content">
          {/* Form */}
          {showForm && (
            <ObjectForm
              object={editingObject}
              onSubmit={handleFormSubmit}
              onCancel={handleCancelForm}
              isEditing={!!editingObject}
            />
          )}

          {/* List */}
          <ObjectList
            objects={filteredObjects}
            loading={loading}
            onEdit={handleEditObject}
            onDelete={handleDeleteObject}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 ObjectStore - Tu tienda de objetos online</p>
      </footer>
    </div>
  );
}

export default App;
