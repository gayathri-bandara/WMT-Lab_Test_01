import { useState } from 'react';
import { createItem } from '../api';

function ItemForm({ onItemAdded }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter an item name');
      return;
    }
    if (!description.trim()) {
      setError('Please enter a description');
      return;
    }
    if (!price || isNaN(price) || parseFloat(price) <= 0) {
      setError('Please enter a valid price');
      return;
    }

    setLoading(true);
    try {
      await createItem({ name, description, price: parseFloat(price) });
      setName('');
      setDescription('');
      setPrice('');
      setError(null);
      onItemAdded();
    } catch (err) {
      console.error('Error creating item:', err);
      setError(err.response?.data?.message || 'Failed to create item. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', padding: '1rem', border: '1px solid #ddd', borderRadius: '4px' }}>
      {error && (
        <div style={{
          padding: '0.75rem',
          marginBottom: '1rem',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          border: '1px solid #f5c6cb',
          borderRadius: '4px'
        }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="name">Item Name:</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter item name"
          style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.5rem', boxSizing: 'border-box' }}
          disabled={loading}
        />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="description">Description:</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter item description"
          style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.5rem', boxSizing: 'border-box', minHeight: '80px' }}
          disabled={loading}
        />
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="price">Price:</label>
        <input
          id="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price"
          step="0.01"
          min="0"
          style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.5rem', boxSizing: 'border-box' }}
          disabled={loading}
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: loading ? 'not-allowed' : 'pointer',
          opacity: loading ? 0.6 : 1
        }}
      >
        {loading ? 'Creating...' : 'Add Item'}
      </button>
    </form>
  );
}

export default ItemForm;
