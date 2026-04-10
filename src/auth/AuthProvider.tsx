import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { Spin, Result, Button } from 'antd';
import keycloak from './keycloak';

interface User {
  sub: string;
  email?: string;
  name?: string;
  givenName?: string;
  familyName?: string;
  preferredUsername?: string;
  roles: string[];
  programmeIds: string[];
}

function buildName(tp: Record<string, unknown>): string | undefined {
  if (tp.name) return tp.name as string;
  const given = tp.given_name as string | undefined;
  const family = tp.family_name as string | undefined;
  if (given && family) return `${given} ${family}`;
  if (given) return given;
  if (family) return family;
  return undefined;
}

function extractUser(tp: Record<string, unknown>): User {
  const realmAccess = tp.realm_access as { roles?: string[] } | undefined;
  return {
    sub: (tp.sub as string) || '',
    email: tp.email as string | undefined,
    name: buildName(tp),
    givenName: tp.given_name as string | undefined,
    familyName: tp.family_name as string | undefined,
    preferredUsername: tp.preferred_username as string | undefined,
    roles: realmAccess?.roles || [],
    programmeIds: (tp.programme_ids as string[]) || [],
  };
}

interface AuthContextType {
  authenticated: boolean;
  user: User | null;
  token: string | null;
  login: () => void;
  logout: () => void;
  hasRole: (role: string) => boolean;
  hasAnyRole: (...roles: string[]) => boolean;
}

const AuthContext = createContext<AuthContextType>({
  authenticated: false,
  user: null,
  token: null,
  login: () => {},
  logout: () => {},
  hasRole: () => false,
  hasAnyRole: () => false,
});

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

// Dev bypass: set VITE_AUTH_BYPASS=true in .env.local to skip Keycloak
const DEV_BYPASS = import.meta.env.VITE_AUTH_BYPASS === 'true';

const DEV_USER: User = {
  sub: 'dev-user',
  email: 'dev@accesshub.local',
  name: 'Dev User',
  preferredUsername: 'dev',
  roles: ['admin'],
  programmeIds: [],
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(DEV_BYPASS);
  const [user, setUser] = useState<User | null>(DEV_BYPASS ? DEV_USER : null);
  const [loading, setLoading] = useState(!DEV_BYPASS);
  const [error, setError] = useState<string | null>(null);
  const initCalled = useRef(false);

  useEffect(() => {
    if (DEV_BYPASS) return;

    // Guard against React.StrictMode double-mount calling init() twice
    if (initCalled.current) return;
    initCalled.current = true;

    // If Keycloak was already initialized (e.g. Vite HMR), reuse state
    if (keycloak.authenticated) {
      setAuthenticated(true);
      if (keycloak.tokenParsed) {
        setUser(extractUser(keycloak.tokenParsed as Record<string, unknown>));
      }
      setLoading(false);
      return;
    }

    keycloak
      .init({
        onLoad: 'login-required',
        checkLoginIframe: false,
        pkceMethod: 'S256',
      })
      .then((auth) => {
        setAuthenticated(auth);
        if (auth && keycloak.tokenParsed) {
          setUser(extractUser(keycloak.tokenParsed as Record<string, unknown>));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('[Auth] Keycloak init failed:', err);
        setError(err?.message || err?.error || String(err) || 'Keycloak initialization failed');
        setLoading(false);
      });

    const interval = setInterval(() => {
      if (keycloak.authenticated) {
        keycloak.updateToken(60).catch(() => {
          keycloak.login();
        });
      }
    }, 30_000);

    return () => clearInterval(interval);
  }, []);

  const login = useCallback(() => keycloak.login(), []);
  const logout = useCallback(() => keycloak.logout(), []);

  const hasRole = useCallback(
    (role: string) => {
      if (!user) return false;
      return user.roles.includes(role) || user.roles.includes('admin');
    },
    [user],
  );

  const hasAnyRole = useCallback(
    (...roles: string[]) => {
      if (!user) return false;
      if (user.roles.includes('admin')) return true;
      return roles.some((r) => user.roles.includes(r));
    },
    [user],
  );

  // Show spinner while Keycloak init is in progress or redirect is happening
  if (loading || (!authenticated && !error)) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" tip="Authenticating..." />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Result
          status="error"
          title="Authentication Failed"
          subTitle={error}
          extra={[
            <Button key="retry" type="primary" onClick={() => window.location.reload()}>
              Retry
            </Button>,
            <Button key="login" onClick={login}>
              Login Again
            </Button>,
          ]}
        />
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{ authenticated, user, token: keycloak.token || null, login, logout, hasRole, hasAnyRole }}
    >
      {children}
    </AuthContext.Provider>
  );
};
