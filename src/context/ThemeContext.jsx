import { createContext, useContext, useEffect, useState } from 'react';

// Fail-safe context hook: HMR(Hot Reload) error o missing provider crash bondho kore
const ThemeContext = createContext({});
export const useTheme = () => useContext(ThemeContext) || {};

export function ThemeProvider({ children }) {
  const [darkMode, setDarkModeState] = useState(() => {
    const savedTheme = localStorage.getItem('ecom_theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('ecom_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('ecom_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkModeState((prev) => !prev);
  };

  const setDarkMode = (val) => {
    setDarkModeState(Boolean(val));
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
