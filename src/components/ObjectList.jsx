import React from 'react';
import '../styles/ObjectList.css';

const ObjectList = ({ objects, onEdit, onDelete, loading }) => {
  // Función para generar un precio aleatorio para simular productos
  const generatePrice = (id) => {
    const prices = [19.99, 29.99, 39.99, 49.99, 59.99, 79.99, 99.99, 149.99, 199.99];
    return prices[id % prices.length];
  };



  // Función para generar emoji de producto basado en el nombre
  const getProductEmoji = (name) => {
    const emojis = ['', '', '', '', '', '', '', '', '', ''];
    const index = name.length % emojis.length;
    return emojis[index];
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (!objects || objects.length === 0) {
    return (
      <div className="empty-state">
        <h3>No hay productos disponibles</h3>
        <p>Agrega un nuevo producto para comenzar</p>
      </div>
    );
  }

  return (
    <div className="products-container">
      <div className="objects-grid">
        {objects.map((object) => {
          const price = generatePrice(object.id);
          const emoji = getProductEmoji(object.name);

          return (
            <div key={object.id} className="object-card">
              <div className="availability-badge">Disponible</div>
              
              {/* Imagen del producto */}
              <div className="product-image">
                {emoji}
              </div>
              
              <div className="object-header">
                <h3 className="object-name">{object.name}</h3>
                <span className="object-id">SKU: {object.id}</span>
              </div>



              {/* Precio */}
              <div className="product-price">
                <span className="price-current">
                  <span className="price-currency">$</span>{price}
                </span>
              </div>
              
              {/* Datos del producto */}
              <div className="object-data">
                {object.data ? (
                  <div className="data-content">
                    {Object.entries(object.data).slice(0, 3).map(([key, value]) => (
                      <div key={key} className="data-item">
                        <span className="data-key">{key}:</span>
                        <span className="data-value">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="data-item">
                    <span className="data-key">Estado:</span>
                    <span className="data-value">Nuevo</span>
                  </div>
                )}
              </div>

              {/* Acciones del producto */}
              <div className="object-actions">
                <button 
                  className="btn-edit"
                  onClick={() => onEdit(object)}
                  title="Editar producto"
                >
                  ✏️ Editar
                </button>
                <button 
                  className="btn-delete"
                  onClick={() => onDelete(object.id)}
                  title="Eliminar producto"
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ObjectList;