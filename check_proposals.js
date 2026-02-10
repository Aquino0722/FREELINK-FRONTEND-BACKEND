const axios = require('axios');

async function checkProposals() {
    const baseUrl = 'http://localhost:5021/api';
    try {
        const response = await axios.get(`${baseUrl}/proposals/projects/3`);
        console.log('Proposals for Project 3:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error(error.message);
    }
}

checkProposals();
