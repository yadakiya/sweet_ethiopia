import { useState, useEffect } from 'react';
import { contactAPI } from '../api';

function AdminFeedback() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getFeedbacks = async () => {
            try {
                const response = await contactAPI.fetchAll();
                if (response.success) {
                    setFeedbacks(response.data);
                }
            } catch (err) {
                console.error("Failed to load feedback", err);
            } finally {
                setLoading(false);
            }
        };
        getFeedbacks();
    }, []);

    if (loading) return <div className="container">Loading Feedbacks...</div>;

    return (
        <div className="container" style={{ padding: '100px 20px' }}>
            <h2>Customer Feedback Management</h2>
            <p>Total Messages: {feedbacks.length}</p>
            
            <div className="feedback-grid" style={{ display: 'grid', gap: '20px', marginTop: '30px' }}>
                {feedbacks.map((item) => (
                    <div key={item._id} style={{
                        padding: '20px',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        backgroundColor: '#f9f9f9'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <strong>{item.name}</strong>
                            <small>{new Date(item.date).toLocaleDateString()}</small>
                        </div>
                        <p style={{ color: '#666', fontSize: '0.9rem' }}>{item.email} | {item.phone || 'No Phone'}</p>
                        <hr />
                        <p><strong>Subject:</strong> {item.subject || 'No Subject'}</p>
                        <p>{item.message}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default AdminFeedback;