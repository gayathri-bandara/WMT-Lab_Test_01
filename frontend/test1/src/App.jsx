import { useEffect, useState } from 'react';
import { getItems } from './api';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getItems();
      setItems(res.data || []);
    } catch (err) {
      console.error('Error fetching items:', err);
      setError('Failed to load items. Please make sure the backend is running on http://localhost:5001');
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Item Manager</h1>
      
      {error && (
        <div style={{
          padding: '1rem',
          marginBottom: '1rem',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          border: '1px solid #f5c6cb',
          borderRadius: '4px'
        }}>
          ⚠️ {error}
        </div>
      )}

      {loading && (
        <div style={{
          padding: '1rem',
          textAlign: 'center',
          color: '#666'
        }}>
          Loading items...
        </div>
      )}

      {!loading && (
        <>
          <ItemForm onItemAdded={fetchItems} />
          <ItemList items={items} onRefresh={fetchItems} />
        </>
      )}
    </div>
  );
}

export default App;