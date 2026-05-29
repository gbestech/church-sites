import api from './api';

const authService = {
    // Login user
    login: async (username, password) => {
        const response = await api.post('/token/', { username, password });
        if (response.data.access) {
            localStorage.setItem('access_token', response.data.access);
            localStorage.setItem('refresh_token', response.data.refresh);
        }
        return response.data;
    },

    // Logout user
    logout: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    },

    // Get current user profile
    getProfile: async () => {
        const response = await api.get('/auth/users/profile/');
        return response.data;
    },

    // Check if user is logged in
    isAuthenticated: () => {
        return localStorage.getItem('access_token') !== null;
    },

    // Get user role
    getUserRole: () => {
        const profile = JSON.parse(localStorage.getItem('user_profile') || '{}');
        return profile.role || null;
    },
};

export default authService;