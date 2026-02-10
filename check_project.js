const axios = require('axios');

async function checkProject() {
    const baseUrl = 'http://localhost:5021/api';
    try {
        const response = await axios.get(`${baseUrl}/projects/1`);
        console.log('Project 1:', JSON.stringify(response.data, null, 2));
        const response2 = await axios.get(`${baseUrl}/projects/2`);
        console.log('Project 2:', JSON.stringify(response2.data, null, 2));
    } catch (error) {
        if (error.response) {
            console.error('Status:', error.response.status, error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

checkProject();
