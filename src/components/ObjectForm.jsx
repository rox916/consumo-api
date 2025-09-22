import React, { useState, useEffect } from 'react';
import '../styles/ObjectForm.css';

const ObjectForm = ({ object, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    data: {}
  });
  const [dataFields, setDataFields] = useState([{ key: '', value: '' }]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEditing && object) {
      setFormData({
        name: object.name || '',
        data: object.data || {}
      });
      
      // Convertir el objeto data a campos editables
      if (object.data) {
        const fields = Object.entries(object.data).map(([key, value]) => ({
          key,
          value: value.toString()
        }));
        setDataFields(fields.length > 0 ? fields : [{ key: '', value: '' }]);
      }
    }
  }, [object, isEditing]);

  const handleNameChange = (e) => {
    setFormData(prev => ({
      ...prev,
      name: e.target.value
    }));
  };

  const handleDataFieldChange = (index, field, value) => {
    const newFields = [...dataFields];
    newFields[index][field] = value;
    setDataFields(newFields);
  };

  const addDataField = () => {
    setDataFields([...dataFields, { key: '', value: '' }]);
  };

  const removeDataField = (index) => {
    if (dataFields.length > 1) {
      const newFields = dataFields.filter((_, i) => i !== index);
      setDataFields(newFields);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Construir el objeto data desde los campos
      const dataObject = {};
      dataFields.forEach(field => {
        if (field.key.trim() && field.value.trim()) {
          // Intentar convertir números
          const numValue = Number(field.value);
          dataObject[field.key.trim()] = isNaN(numValue) ? field.value.trim() : numValue;
        }
      });

      const objectToSubmit = {
        name: formData.name.trim(),
        data: Object.keys(dataObject).length > 0 ? dataObject : null
      };

      await onSubmit(objectToSubmit);
      
      // Limpiar formulario si no es edición
      if (!isEditing) {
        setFormData({ name: '', data: {} });
        setDataFields([{ key: '', value: '' }]);
      }
    } catch (error) {
      console.error('Error al enviar formulario:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="object-form">
      <h2>{isEditing ? 'Editar Objeto' : 'Agregar Nuevo Objeto'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre del Objeto *</label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleNameChange}
            placeholder="Ej: iPhone 15 Pro, Samsung Galaxy S24..."
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label>Datos Adicionales</label>
          <div className="data-fields">
            {dataFields.map((field, index) => (
              <div key={index} className="data-field-row">
                <input
                  type="text"
                  placeholder="Clave (ej: color, precio)"
                  value={field.key}
                  onChange={(e) => handleDataFieldChange(index, 'key', e.target.value)}
                  disabled={isSubmitting}
                />
                <input
                  type="text"
                  placeholder="Valor (ej: azul, 999.99)"
                  value={field.value}
                  onChange={(e) => handleDataFieldChange(index, 'value', e.target.value)}
                  disabled={isSubmitting}
                />
                {dataFields.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-remove"
                    onClick={() => removeDataField(index)}
                    disabled={isSubmitting}
                  >
                    ❌
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              className="btn btn-add-field"
              onClick={addDataField}
              disabled={isSubmitting}
            >
              ➕ Agregar Campo
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!formData.name.trim() || isSubmitting}
          >
            {isSubmitting ? 'Guardando...' : (isEditing ? 'Actualizar' : 'Crear Objeto')}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ObjectForm;