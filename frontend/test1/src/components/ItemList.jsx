import { useState } from 'react';
import { deleteItem } from '../api';

function ItemList({ items, onRefresh }) {
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    setDeleting(id);
    setError(null);
    try {
      await deleteItem(id);
      onRefresh();
    } catch (err) {
      console.error('Error deleting item:', err);
      setError(err.response?.data?.message || 'Failed to delete item');
    } finally {
      setDeleting(null);
    }
  };

  if (items.length === 0) {
    return (
      <div>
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
        <div style={{ padding: '1rem', textAlign: 'center', color: '#666' }}>
          No items found. Add one to get started!
        </div>
      </div>
    );
  }

  return (
    <div>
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
      <h2>Items</h2>
      <div style={{ display: 'grid', gap: '1rem' }}>
        {items.map((item) => (
          <div
            key={item._id}
            style={{
              padding: '1rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#f9f9f9',
              opacity: deleting === item._id ? 0.6 : 1
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>{item.name}</h3>
                {item.description && (
                  <p style={{ margin: '0.5rem 0', color: '#666' }}>{item.description}</p>
                )}
                {item.price && (
                  <p style={{ margin: '0.5rem 0', fontWeight: 'bold', color: '#007bff' }}>
                    Price: ${parseFloat(item.price).toFixed(2)}
                  </p>
                )}
                {item.createdAt && (
                  <small style={{ color: '#999' }}>
                    Created: {new Date(item.createdAt).toLocaleDateString()}
                  </small>
                )}
              </div>
              <button
                onClick={() => handleDelete(item._id)}
                disabled={deleting === item._id}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: deleting === item._id ? 'not-allowed' : 'pointer',
                  marginLeft: '1rem',
                  opacity: deleting === item._id ? 0.6 : 1
                }}
              >
                {deleting === item._id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemList;
