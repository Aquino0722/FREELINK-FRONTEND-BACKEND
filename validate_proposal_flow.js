const axios = require('axios');

async function validateFullFlow() {
    const baseUrl = 'http://localhost:5021/api';

    try {
        console.log('--- VALIDATING FULL FLOW ---');

        // 1. Login Client
        console.log('1. Logging in Client...');
        const clientLogin = await axios.post(`${baseUrl}/auth/login`, {
            email: 'client_test_antigravity@test.com',
            password: 'Test1234!'
        });
        const clientToken = clientLogin.data.token;
        const clientId = clientLogin.data.user.userId;

        // 2. Create Project
        console.log('2. Creating Project...');
        const projectResponse = await axios.post(`${baseUrl}/projects`, {
            title: `Flow Validation Project ${Date.now()}`,
            description: 'Validation of proposal acceptance flow.',
            budget: 1500,
            deadlineDate: '2026-12-31',
            requiredSkills: []
        }, { headers: { Authorization: `Bearer ${clientToken}` } });
        const projectId = projectResponse.data.projectId;
        console.log(`Project Created: ID ${projectId}`);

        // 3. Login Freelancer
        console.log('3. Logging in Freelancer...');
        const freeLogin = await axios.post(`${baseUrl}/auth/login`, {
            email: 'freelancer_test_antigravity@test.com',
            password: 'Test1234!'
        });
        const freeToken = freeLogin.data.token;
        const freeId = freeLogin.data.user.userId;

        // 4. Freelancer Submits Proposal
        console.log('4. Creating Proposal...');
        const proposalResponse = await axios.post(`${baseUrl}/proposals`, {
            projectId: projectId,
            freelancerId: freeId,
            totalCost: 1500,
            costBreakdown: [{ itemDescription: "Total Work", amount: 1500, itemOrder: 1 }],
            timeline: [{ milestoneName: "Delivery", description: "Final", estimatedDuration: 10, itemOrder: 1 }],
            deliverables: [{ deliverableName: "App", description: "Clean code", itemOrder: 1 }]
        }, { headers: { Authorization: `Bearer ${freeToken}` } });
        const proposalId = proposalResponse.data.proposalId;
        console.log(`Proposal Created: ID ${proposalId}`);

        // 5. Client Views Proposals
        console.log('5. Client Fetching Proposals for Project...');
        const listResponse = await axios.get(`${baseUrl}/proposals/projects/${projectId}`, {
            headers: { Authorization: `Bearer ${clientToken}` }
        });
        console.log(`Client found ${listResponse.data.proposals.length} proposals.`);

        // 6. Client Accepts Proposal
        console.log('6. Client Accepting Proposal...');
        const acceptResponse = await axios.post(`${baseUrl}/proposals/${proposalId}/accept`, {}, {
            headers: { Authorization: `Bearer ${clientToken}` }
        });
        console.log('Accept Response:', acceptResponse.data.message);

        // 7. Final Validation: Check Project Status
        console.log('7. Final Validation: Checking Project Status...');
        const checkProject = await axios.get(`${baseUrl}/projects/${projectId}`, {
            headers: { Authorization: `Bearer ${clientToken}` }
        });

        console.log('--- RESULTS ---');
        console.log(`Project Status: ${checkProject.data.projectStatus}`);
        console.log(`Assigned Freelancer: ${checkProject.data.assignedFreelancerId}`);

        if (checkProject.data.projectStatus === 'Asignado' && checkProject.data.assignedFreelancerId === freeId) {
            console.log('✅ FLOW SUCCESSFUL: Project correctly assigned!');
        } else {
            console.log('❌ FLOW FAILED: Project status or assignee mismatch.');
        }

    } catch (error) {
        console.error('ERROR during flow:', error.response?.data || error.message);
    }
}

validateFullFlow();
