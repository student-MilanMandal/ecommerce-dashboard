import { createContext, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Fail-safe context hook: HMR(Hot Reload) error o missing provider crash bondho kore
const ThemeContext = createContext({});
export const useTheme = () => useContext(ThemeContext) || {};

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useLocalStorage('ecom_theme', 'dark');
  const darkMode = themeMode === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setThemeMode(darkMode ? 'light' : 'dark');
  };

  const setDarkMode = (val) => {
    setThemeMode(val ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode, setDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
