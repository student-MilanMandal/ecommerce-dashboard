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


// Fail-safe context hook: HMR(Hot Reload) error o missing provider crash bondho kore
const AuthContext = createContext({});
export const useAuth = () => useContext(AuthContext) || {};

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

  const registerUser = ({ name, email, password }) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const emailClean = normalizeEmail(email);
        const existingAccount = getAccountData(emailClean);

        if (existingAccount && existingAccount.isRegistered) {
          reject(new Error(`An account with email ${emailClean} already exists. Please sign in instead.`));
          return;
        }

        const finalName = name && name.trim()
          ? name.trim()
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

        const newAccount = {
          password: password,
          isRegistered: true,
          userProfile: newProfile,
          products: existingAccount?.products || INITIAL_PRODUCTS,
          categories: existingAccount?.categories || INITIAL_CATEGORIES,
          notifications: existingAccount?.notifications || INITIAL_NOTIFICATIONS,
          activities: existingAccount?.activities || INITIAL_ACTIVITIES,
        };

        saveAccountData(emailClean, newAccount);
        resolve({ success: true, email: emailClean, user: newProfile });
      }, 100);
    });
  };

  const login = (emailInput, inputName, inputPassword) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const emailClean = normalizeEmail(emailInput);
        let account = getAccountData(emailClean);

        if (!account || !account.isRegistered) {
          reject(
            new Error(
              `No registered account found for ${emailClean}. You MUST register an account first before logging in! Click "Register Now" below.`
            )
          );
          return;
        }

        // Verify password set during registration
        if (inputPassword !== account.password) {
          reject(new Error('Incorrect password! Please enter the exact password you set during registration.'));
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
    const activePassword = currentAcc?.password || '';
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

  const resetPassword = (targetEmail, newPassword) => {
    const emailToReset = normalizeEmail(targetEmail || activeEmail);
    const account = getAccountData(emailToReset);

    if (!account || !account.isRegistered) {
      return {
        success: false,
        error: `No registered account found for ${emailToReset}. Please register an account first.`,
      };
    }

    if (!newPassword || newPassword.length < 6) {
      return {
        success: false,
        error: 'New password must be at least 6 characters long.',
      };
    }

    const updated = {
      ...account,
      password: newPassword,
    };
    saveAccountData(emailToReset, updated);
    if (emailToReset === activeEmail) {
      setActiveAccount(updated);
    }
    return { success: true };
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
        adminPassword: activeAccount?.password || '',
        changePassword,
        resetPassword,
        registerUser,
        login,
        logout,
        updateAuthUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
