import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'jeevansathi_user';

const DEMO_USER = {
  id: 'me-001',
  fullName: 'Siddharth Verma',
  email: 'siddharth@jeevansathi.demo',
  gender: 'Groom',
  age: 29,
  location: 'Bengaluru, Karnataka',
  education: 'M.Tech, IIT Delhi',
  profession: 'Principal Product Engineer',
  membership: 'Free',
  profileCompletion: 82,
  photo:
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const login = ({ email, fullName }) => {
    const loggedInUser = {
      ...DEMO_USER,
      email: email || DEMO_USER.email,
      fullName: fullName || DEMO_USER.fullName,
    };
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = (profileData) => {
    const newUser = {
      ...DEMO_USER,
      ...profileData,
      id: `user-${Date.now()}`,
      profileCompletion: 92,
      membership: 'Free',
    };
    setUser(newUser);
    return newUser;
  };

  const upgradeMembership = (planName) => {
    setUser((prev) => (prev ? { ...prev, membership: planName } : prev));
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        upgradeMembership,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
