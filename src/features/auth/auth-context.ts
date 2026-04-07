import { createContext } from 'react';
import type { Dispatch } from 'react';
import type { AuthState, AuthAction } from './authReducer';

export interface AuthContextType {
  state: AuthState;
  dispatch: Dispatch<AuthAction>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
