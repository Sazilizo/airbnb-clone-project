import { mockProperties } from "../mockData";

/**
 * Fetches property data from mock database or real API
 * @param {string} url - The URL to fetch from ('mock-properties' for all, 'mock-properties/1' for by ID)
 * @param {object} options - Additional fetch options (headers, etc.)
 * @returns {Promise} Promise that resolves to the data
 */
export const useFetch = async (url, options = {}) => {
    try {
        // Handle mock data requests
        if (url === 'mock-properties') {
            // Simulate network delay for realism
            await new Promise(resolve => setTimeout(resolve, 300));
            return mockProperties;
        }

        // Handle mock data by ID requests (e.g., 'mock-properties/1')
        if (url.startsWith('mock-properties/')) {
            const id = parseInt(url.split('/')[1]);
            if (isNaN(id)) {
                throw new Error('Invalid property ID');
            }

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 200));

            const property = mockProperties.find(prop => prop.id === id);
            if (!property) {
                throw new Error(`Property with ID ${id} not found`);
            }

            return property;
        }

        // Handle real API calls with fetch
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error('Fetch error:', error);
        throw error; // Re-throw so useQuery can handle it
    }
};