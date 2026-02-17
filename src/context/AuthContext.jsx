import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContextDefinition';
// import api from '../services/api'; // Reserved for future API integration

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        return (storedUser && token) ? JSON.parse(storedUser) : null;
    });

    useEffect(() => {
        // Since we initialize from localStorage, we just ensure loading is false
        // In a real app, you might verify the token here
    }, []);

    const login = async (email, password) => {
        try {
            // In a real app, this would be an API call
            // const response = await api.post('/auth/login', { email, password });
            // const { token, user: userData } = response.data;

            // For demonstration, use dummy data
            if (email && password) {
                const dummyUser = {
                    id: '1',
                    name: 'John Doe',
                    email: email,
                    role: email.includes('admin') ? 'ADMIN' : email.includes('staff') ? 'STAFF' : 'STUDENT',
                };
                const dummyToken = 'dummy-jwt-token';

                localStorage.setItem('token', dummyToken);
                localStorage.setItem('user', JSON.stringify(dummyUser));
                setUser(dummyUser);
                return { success: true };
            }
            return { success: false, message: 'Invalid credentials' };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// useAuth moved to separate file useAuth.js
