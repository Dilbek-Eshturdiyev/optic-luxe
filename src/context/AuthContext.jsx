import { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext(null);

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };
    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    case 'LOADED':
      return { ...state, isLoading: false };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem('optic_luxe_user');
    if (saved) {
      try {
        dispatch({ type: 'LOGIN', payload: JSON.parse(saved) });
      } catch {
        dispatch({ type: 'LOADED' });
      }
    } else {
      dispatch({ type: 'LOADED' });
    }
  }, []);

  const login = (userData) => {
    const user = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('optic_luxe_user', JSON.stringify(user));
    dispatch({ type: 'LOGIN', payload: user });
  };

  const loginWithProvider = (provider) => {
    const mockUser = {
      id: Date.now().toString(),
      firstName: 'Foydalanuvchi',
      lastName: provider,
      email: `user@${provider.toLowerCase()}.com`,
      phone: '',
      provider,
      avatar: provider[0].toUpperCase(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('optic_luxe_user', JSON.stringify(mockUser));
    dispatch({ type: 'LOGIN', payload: mockUser });
  };

  const logout = () => {
    localStorage.removeItem('optic_luxe_user');
    dispatch({ type: 'LOGOUT' });
  };

  const updateProfile = (data) => {
    const updated = { ...state.user, ...data };
    localStorage.setItem('optic_luxe_user', JSON.stringify(updated));
    dispatch({ type: 'UPDATE_PROFILE', payload: data });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        loginWithProvider,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
