import { useEffect } from 'react';
import api from '../lib/axios';

function Home() {

    async function checkHealth() {
        try {
            const response = await api.get('/health');
            console.log(response.data);
        } catch (error) {
            console.error('Health Check Failed:', error.response?.data || error.message);
        }
    }

    useEffect(() => {
        checkHealth();
    }, []);

    return <h1>Hello</h1>;
}

export default Home;