import { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore the logged-in user when the application loads
    useEffect(() => {
        const token = localStorage.getItem('token');

        const loadUser = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await API.get('/auth/profile');
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem('token');
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    // Register a new user
    const register = async (userData) => {
        const response = await API.post('/auth/register', userData);

        localStorage.setItem('token', response.data.token);
        setUser(response.data.user);

        return response.data;
    };

    // Login existing user
    const login = async (credentials) => {
        const response = await API.post('/auth/login', credentials);

        localStorage.setItem('token', response.data.token);
        setUser(response.data.user);

        return response.data;
    };

    // Logout user
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook
export const useAuth = () => useContext(AuthContext);