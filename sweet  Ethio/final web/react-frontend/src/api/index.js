import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const contactAPI = {
    create: async (formData) => {
        try {
            const response = await API.post('/contact', formData);
            return response.data;
        } catch (error) {
            console.error("API Contact Error:", error);
            throw error;
        }
    },
    fetchAll: async () => {
        try {
            const response = await API.get('/contact');
            return response.data; 
        } catch (error) {
            console.error("API Contact Fetch Error:", error);
            throw error;
        }
    },
    delete: async (id) => {
        const response = await API.delete(`/contact/${id}`);
        return response.data;
    }
};

export const ordersAPI = {
    create: async (orderData) => {
        try {
            const response = await API.post('/orders', orderData);
            return response.data;
        } catch (error) {
            console.error("API Order Error:", error);
            throw error;
        }
    },
    // ADD THIS SECTION BELOW - It was missing!
    fetchAll: async () => {
        try {
            const response = await API.get('/orders');
            return response.data;
        } catch (error) {
            console.error("API Order Fetch Error:", error);
            throw error;
        }
    },
    delete: async (id) => {
        try {
            const response = await API.delete(`/orders/${id}`);
            return response.data;
        } catch (error) {
            console.error("API Order Delete Error:", error);
            throw error;
        }
    }
};