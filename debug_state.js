const axios = require('axios');

async function checkState() {
    const baseUrl = 'http://localhost:5021/api';
    try {
        const clientLogin = await axios.post(`${baseUrl}/auth/login`, {
            email: 'client_test_antigravity@test.com',
            password: 'Test1234!'
        });
        const token = clientLogin.data.token;
        console.log('Token obtained.');

        const proposalId = 3;
        const response = await axios.get(`${baseUrl}/proposals/${proposalId}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Proposal State:', JSON.stringify(response.data, null, 2));
    } catch (e) {
        console.error(e.response?.data || e.message);
    }
}

checkState();
