import * as SecureStore from "expo-secure-store";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

import { darkColors, lightColors, type ThemeColors, type ThemeMode } from "./colors";

const THEME_STORAGE_KEY = "salvation-church-theme";

type ThemeContextValue = {
  colors: ThemeColors;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>("light");

  useEffect(() => {
    let isMounted = true;

    SecureStore.getItemAsync(THEME_STORAGE_KEY)
      .then((storedMode) => {
        if (isMounted && (storedMode === "light" || storedMode === "dark")) {
          setThemeModeState(storedMode);
        }
      })
      .catch(() => {
        // Keep the church's light theme if local preference storage is unavailable.
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    SecureStore.setItemAsync(THEME_STORAGE_KEY, mode).catch(() => {
      // The selected theme remains active for this session if persistence fails.
    });
  }, []);

  const value = useMemo(
    () => ({
      colors: themeMode === "dark" ? darkColors : lightColors,
      themeMode,
      setThemeMode,
    }),
    [setThemeMode, themeMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useAppTheme must be used inside ThemeProvider");
  }

  return context;
}
