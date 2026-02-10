const axios = require('axios');

async function testBackend() {
    const baseUrl = 'http://localhost:5021/api';

    try {
        console.log('1. Registering/Logging in Client...');
        const clientLogin = await axios.post(`${baseUrl}/auth/login`, {
            email: 'client_test_antigravity@test.com',
            password: 'Test1234!'
        });
        const clientToken = clientLogin.data.token;
        console.log('Client Token obtained.');

        console.log('2. Creating Project...');
        const projectResponse = await axios.post(`${baseUrl}/projects`, {
            title: 'Test Project Antigravity Node',
            description: 'Description for test project',
            budget: 1000,
            deadlineDate: '2026-12-31',
            requiredSkillIds: []
        }, {
            headers: { Authorization: `Bearer ${clientToken}` }
        });
        const projectId = projectResponse.data.projectId;
        console.log(`Project Created: ID ${projectId}`);

        console.log('3. Logging in Freelancer...');
        const freelancerLogin = await axios.post(`${baseUrl}/auth/login`, {
            email: 'freelancer_test_antigravity@test.com',
            password: 'Test1234!'
        });
        const freelancerToken = freelancerLogin.data.token;
        const freelancerId = freelancerLogin.data.user.userId;
        console.log(`Freelancer Token obtained. ID: ${freelancerId}`);

        console.log('4. Creating Proposal...');
        const proposalPayload = {
            projectId: projectId,
            freelancerId: freelancerId,
            totalCost: 100,
            costBreakdown: [
                { itemDescription: 'Milestone 1', amount: 100, itemOrder: 1 }
            ],
            timeline: [
                { milestoneName: 'Milestone 1', description: 'desc', estimatedDuration: 10, itemOrder: 1 }
            ],
            deliverables: [
                { deliverableName: 'Deliverable 1', description: 'desc', itemOrder: 1 }
            ]
        };

        const proposalResponse = await axios.post(`${baseUrl}/proposals`, proposalPayload, {
            headers: { Authorization: `Bearer ${freelancerToken}` }
        });
        console.log('Proposal Created Successfully!');
        console.log(JSON.stringify(proposalResponse.data, null, 2));

    } catch (error) {
        console.error('Error during test:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error(error.message);
        }
    }
}

testBackend();
