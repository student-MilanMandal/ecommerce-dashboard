import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess, logoutUser, updateUserProfile } from '../redux/slices/authSlice';
import {
  getAccountData,
  saveAccountData,
  normalizeEmail,
} from '../services/accountSync';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACTIVITIES,
} from '../services/data';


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
  const dispatch = useDispatch();

  const [activeEmail, setActiveEmail] = useState(() => {
    return localStorage.getItem('emart_active_email') || 'admin@emart.com';
  });

  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('emart_auth_token');
    const savedUser = localStorage.getItem('emart_user');
    if (token && savedUser) {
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

  const [activeAccount, setActiveAccount] = useState(() => {
    const savedEmail = localStorage.getItem('emart_active_email') || 'admin@emart.com';
    return getAccountData(savedEmail);
  });

  // Sync active user to local storage & Redux
  useEffect(() => {
    if (isAuthenticated && user) {
      localStorage.setItem('emart_auth_token', 'active_session_token_99');
      localStorage.setItem('emart_user', JSON.stringify(user));
      localStorage.setItem('emart_active_email', user.email);
    } else {
      localStorage.removeItem('emart_auth_token');
      localStorage.removeItem('emart_user');
    }
  }, [isAuthenticated, user]);

  const login = (emailInput, inputName, inputPassword) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const emailClean = normalizeEmail(emailInput);
        let account = getAccountData(emailClean);

        if (account) {
          // Existing Account: verify saved password
          const expectedPassword = account.password || 'admin123';
          if (inputPassword !== expectedPassword) {
            reject(new Error(`Incorrect password! Please enter your valid password for ${emailClean}.`));
            return;
          }

          const finalName = inputName && inputName.trim()
            ? inputName.trim()
            : account.userProfile?.name || emailClean.split('@')[0].split(/[._-]/).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

          const currentAvatar = account.userProfile?.avatar;
          const updatedAvatar = (!currentAvatar || currentAvatar.includes('ui-avatars.com'))
            ? generateAvatarUrl(finalName)
            : currentAvatar;

          account.userProfile = {
            ...account.userProfile,
            name: finalName,
            email: emailClean,
            initials: formatInitials(finalName),
            avatar: updatedAvatar,
          };
          saveAccountData(emailClean, account);
        } else {
          // New Account: first-time login requires default password 'admin123'
          // After login, go to Settings → Change Password to set your own password.
          if (inputPassword !== 'admin123') {
            reject(new Error(
              'New account detected! Default password is "admin123". Login first, then go to Settings → Change Password to set your own password.'
            ));
            return;
          }

          const finalName = inputName && inputName.trim()
            ? inputName.trim()
            : emailClean.split('@')[0].split(/[._-]/).map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

          const initials = formatInitials(finalName);
          const avatarUrl = generateAvatarUrl(finalName);

          const newProfile = {
            id: 'usr_' + Date.now(),
            name: finalName,
            email: emailClean,
            role: 'Store Admin',
            initials: initials,
            status: 'Online',
            avatar: avatarUrl,
            bio: 'Managing product catalog, stock inventory, and store operations.',
          };

          account = {
            password: 'admin123',          // Default password for first login
            userProfile: newProfile,
            products: INITIAL_PRODUCTS,
            categories: INITIAL_CATEGORIES,
            notifications: INITIAL_NOTIFICATIONS,
            activities: INITIAL_ACTIVITIES,
          };

          saveAccountData(emailClean, account);
        }

        setActiveEmail(emailClean);
        setActiveAccount(account);
        setUser(account.userProfile);
        setIsAuthenticated(true);
        dispatch(loginSuccess(account.userProfile));

        // Notify ProductContext of account switch
        window.dispatchEvent(new CustomEvent('emart_account_switched', { detail: account }));

        resolve({ success: true, user: account.userProfile });
      }, 100);
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    dispatch(logoutUser());
  };

  const changePassword = (currentPassword, newPassword) => {
    const currentAcc = getAccountData(activeEmail) || activeAccount;
    const activePassword = currentAcc?.password || 'admin123';
    if (currentPassword !== activePassword) {
      return { success: false, error: 'Current password does not match.' };
    }

    const updated = {
      ...currentAcc,
      password: newPassword,
    };
    setActiveAccount(updated);
    saveAccountData(activeEmail, updated);
    return { success: true };
  };

  const resetPassword = (targetEmail) => {
    const emailToReset = (targetEmail || activeEmail || 'admin@emart.com').toLowerCase().trim();
    const account = getAccountData(emailToReset) || activeAccount;
    if (account) {
      const updated = {
        ...account,
        password: 'admin123',
      };
      saveAccountData(emailToReset, updated);
      if (emailToReset === activeEmail) {
        setActiveAccount(updated);
      }
    }
  };

  const updateAuthUser = (updatedFields) => {
    setUser((prev) => {
      const nextName = updatedFields.name || prev?.name || 'Milan Mandal';
      const computedInitials = formatInitials(nextName);
      let nextAvatar = updatedFields.avatar || prev?.avatar;
      if (!nextAvatar || nextAvatar.includes('ui-avatars.com')) {
        nextAvatar = generateAvatarUrl(nextName);
      }

      const next = {
        ...prev,
        ...updatedFields,
        name: nextName,
        initials: computedInitials,
        avatar: nextAvatar,
      };
      dispatch(updateUserProfile(next));

      const currentAcc = getAccountData(activeEmail) || activeAccount || {};
      const updatedAcc = {
        ...currentAcc,
        userProfile: next,
      };
      setActiveAccount(updatedAcc);
      saveAccountData(activeEmail, updatedAcc);

      return next;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        activeEmail,
        activeAccount,
        isAuthenticated,
        adminPassword: activeAccount?.password || 'admin123',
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
