import { useState, useEffect } from 'react';
import { contactAPI, ordersAPI } from '../api';

function AdminDashboard() {
  const [view, setView] = useState('feedback'); // 'feedback' or 'orders'
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch Data with Error Handling
  const loadData = async () => {
    setLoading(true);
    try {
      const response = view === 'feedback' 
        ? await contactAPI.fetchAll() 
        : await ordersAPI.fetchAll();
      
      // Ensure data is always an array to prevent .map() crashes
      if (response && response.success) {
        setData(Array.isArray(response.data) ? response.data : []);
      } else {
        setData([]);
      }
    } catch (err) {
      console.error("Error loading data:", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [view]);

  // 2. Delete Logic
  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete this ${view}?`)) {
      try {
        const res = view === 'feedback' 
          ? await contactAPI.delete(id) 
          : await ordersAPI.delete(id);
        
        if (res.success) {
          setData(prev => prev.filter(item => item._id !== id));
        }
      } catch (err) {
        alert("Delete failed. Check backend connection.");
      }
    }
  };

  return (
    <div style={{ padding: '120px 20px', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
      <h1 style={{ textAlign: 'center', color: '#800080' }}>Sweet Ethiopia Admin</h1>
      
      {/* TAB SWITCHER */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', margin: '30px 0' }}>
        <button onClick={() => setView('feedback')} style={tabBtnStyle(view === 'feedback')}>
          📩 Messages ({view === 'feedback' ? data.length : '...'})
        </button>
        <button onClick={() => setView('orders')} style={tabBtnStyle(view === 'orders')}>
          🛍️ Orders ({view === 'orders' ? data.length : '...'})
        </button>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading {view}...</p>
      ) : (
        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          {/* Safeguard: Ensure data is an array before mapping */}
          {Array.isArray(data) && data.length > 0 ? data.map((item) => (
            <div key={item._id} style={cardStyle}>
              {view === 'feedback' ? (
                /* --- FEEDBACK CARD --- */
                <div>
                  <h3 style={{ color: '#333' }}>{item.name || "Unknown User"}</h3>
                  <p><strong>Email:</strong> {item.email}</p>
                  <p style={{ background: '#eee', padding: '10px', borderRadius: '5px' }}>
                    "{item.message}"
                  </p>
                </div>
              ) : (
                /* --- ORDER CARD --- */
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3>Order: {item.customerName || "No Name"}</h3>
                    <span style={statusBadge}>{item.status || 'Pending'}</span>
                  </div>
                  <p><strong>Email:</strong> {item.customerEmail}</p>
                  
                  {/* ITEM LIST PROTECTION: This was causing your crash */}
                  <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '8px', marginTop: '10px' }}>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '10px' }}>Items:</h4>
                    {item.items && Array.isArray(item.items) && item.items.length > 0 ? (
                      item.items.map((prod, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                          <span>{prod.name} x{prod.quantity}</span>
                          <span>{(prod.price * (prod.quantity || 1)).toFixed(2)} ETB</span>
                        </div>
                      ))
                    ) : (
                      <p style={{ color: '#888', fontStyle: 'italic' }}>No item details found.</p>
                    )}
                    
                    <div style={{ borderTop: '1px solid #ccc', marginTop: '10px', paddingTop: '10px', textAlign: 'right' }}>
                      <strong style={{ color: '#800080', fontSize: '1.1rem' }}>
                        Total: {(item.totalAmount || 0).toFixed(2)} ETB
                      </strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.7rem', color: '#999' }}>
                  ID: {item._id} | {new Date(item.createdAt || item.date).toLocaleDateString()}
                </span>
                <button onClick={() => handleDelete(item._id)} style={deleteBtnStyle}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '50px', background: '#fff' }}>
              <p>No {view} found in database.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// STYLES
const tabBtnStyle = (active) => ({
  padding: '10px 25px',
  backgroundColor: active ? '#800080' : '#ddd',
  color: active ? 'white' : '#333',
  border: 'none',
  borderRadius: '25px',
  cursor: 'pointer',
  fontWeight: 'bold',
  transition: '0.3s'
});

const cardStyle = {
  background: 'white',
  padding: '20px',
  borderRadius: '12px',
  marginBottom: '20px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  borderLeft: '8px solid #800080'
};

const statusBadge = {
  background: '#e0cce0',
  color: '#800080',
  padding: '4px 12px',
  borderRadius: '15px',
  fontSize: '0.8rem',
  fontWeight: 'bold'
};

const deleteBtnStyle = {
  backgroundColor: '#ff4d4d',
  color: 'white',
  border: 'none',
  padding: '6px 15px',
  borderRadius: '5px',
  cursor: 'pointer'
};

export default AdminDashboard;