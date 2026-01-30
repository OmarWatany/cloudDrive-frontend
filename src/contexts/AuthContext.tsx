import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosClient from '@/lib/axios';
import { User } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const responce = await axiosClient.post('auth/login', {
      email,
      password,
    });
    if (responce) {
      const userData = {
        id: responce.data?.userId,
        email: responce.data?.userEmail,
        role: responce.data?.role,
        profile: {
          name: responce.data?.profile.name,
        },
        access_token: responce.data?.access_token,
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      console.log(responce);
      return true;
    }
    return false;
  };

  const [maxId, setMaxId] = useState(0);
  const signup = async (
    email: string,
    password: string,
    name: string,
  ): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('users') || '{}');

    if (users[email]) {
      return false; // User already exists
    }

    users[email] = { password, name };
    localStorage.setItem('users', JSON.stringify(users));

    const userData = {
      id: maxId,
      email,
      profile: { name },
      role: 'USER',
      access_token: 'ACCESS_TOKEN',
    };
    setMaxId(maxId + 1);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
