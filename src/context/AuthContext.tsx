import { createContext, useContext, useReducer, type ReactNode } from 'react';

type User = {
  id: number;
  email: string;
  [key: string]: unknown;
};

type AuthState = {
  user?: User;
  loading: boolean;
  error?: string;
};

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' };

const initialState: AuthState = {
  user: undefined,
  loading: false,
  error: undefined,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: undefined };
    case 'LOGIN_SUCCESS':
      return { user: action.payload, loading: false, error: undefined };
    case 'LOGIN_FAILURE':
      return { user: undefined, loading: false, error: action.payload };
    case 'LOGOUT':
      return { user: undefined, loading: false, error: undefined };
    default:
      return state;
  }
}

const AuthContext = createContext<
  { state: AuthState; dispatch: React.Dispatch<AuthAction> } | undefined
>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  return <AuthContext.Provider value={{ state, dispatch }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}