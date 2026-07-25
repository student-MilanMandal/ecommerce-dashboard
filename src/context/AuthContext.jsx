import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

function formatInitials(name) {
  if (!name) return 'SA';
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function generateAvatarUrl(name) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'Admin')}&background=6366f1&color=fff&bold=true&size=128`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('emart_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = localStorage.getItem('emart_auth_token');
    return Boolean(token);
  });

  const [adminPassword, setAdminPassword] = useState(() => {
    return localStorage.getItem('emart_admin_password') || 'admin123';
  });

  useEffect(() => {
    if (isAuthenticated && user) {
      localStorage.setItem('emart_auth_token', 'active_session_token_99');
      localStorage.setItem('emart_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('emart_auth_token');
      localStorage.removeItem('emart_user');
    }
  }, [isAuthenticated, user]);

  const changePassword = (currentPassword, newPassword) => {
    const activePassword = localStorage.getItem('emart_admin_password') || adminPassword || 'admin123';
    if (currentPassword !== activePassword) {
      return { success: false, error: 'Current password does not match.' };
    }
    setAdminPassword(newPassword);
    localStorage.setItem('emart_admin_password', newPassword);
    return { success: true };
  };

  const resetPassword = () => {
    setAdminPassword('admin123');
    localStorage.setItem('emart_admin_password', 'admin123');
  };

  const login = (email, inputName, inputPassword) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const activePassword = localStorage.getItem('emart_admin_password') || adminPassword || 'admin123';
        if (inputPassword && inputPassword !== activePassword) {
          reject(new Error('Incorrect password! Please enter your correct admin password.'));
          return;
        }

        const emailClean = email ? email.trim() : 'admin@emart.com';
        const finalName = inputName && inputName.trim()
          ? inputName.trim()
          : emailClean.split('@')[0].split(/[._-]/).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

        const initials = formatInitials(finalName);
        const avatarUrl = generateAvatarUrl(finalName);

        const loggedUser = {
          id: 'usr_' + Date.now(),
          name: finalName,
          email: emailClean,
          role: 'Store Admin',
          initials: initials,
          status: 'Online',
          avatar: avatarUrl,
          bio: 'Managing product catalog, stock inventory, and store operations.',
        };

        setUser(loggedUser);
        setIsAuthenticated(true);
        localStorage.setItem('emart_auth_token', 'active_session_token_99');
        localStorage.setItem('emart_user', JSON.stringify(loggedUser));
        localStorage.setItem('ecom_user_profile', JSON.stringify(loggedUser));
        resolve({ success: true, user: loggedUser });
      }, 100);
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('emart_auth_token');
    localStorage.removeItem('emart_user');
    localStorage.removeItem('ecom_user_profile');
  };

  const updateAuthUser = (updatedFields) => {
    setUser((prev) => {
      const next = { ...prev, ...updatedFields };
      if (!next.avatar && next.name) {
        next.avatar = generateAvatarUrl(next.name);
      }
      localStorage.setItem('emart_user', JSON.stringify(next));
      localStorage.setItem('ecom_user_profile', JSON.stringify(next));
      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        adminPassword,
        changePassword,
        resetPassword,
        login,
        logout,
        updateAuthUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
