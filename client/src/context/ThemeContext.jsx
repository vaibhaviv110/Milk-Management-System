
import {
    createContext,
    useContext,
    useEffect,
    useState,
    useCallback
} from "react";

import API from "../api/axios";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("light");
    const [themeLoading, setThemeLoading] = useState(true);

    // Apply theme to complete application
    const applyTheme = useCallback((mode) => {
        document.documentElement.setAttribute("data-theme", mode);
        document.body.setAttribute("data-theme", mode);
    }, []);

    // Fetch global theme from database
    const fetchTheme = useCallback(async () => {
        try {
            const response = await API.get("/theme");

            const savedTheme =
                response.data.theme?.mode === "dark" ? "dark" : "light";

            setTheme((previousTheme) => {
                if (previousTheme !== savedTheme) {
                    return savedTheme;
                }
                return previousTheme;
            });

            applyTheme(savedTheme);

        } catch (error) {
            console.error("Fetch theme error:", error);
        } finally {
            setThemeLoading(false);
        }
    }, [applyTheme]);

    useEffect(() => {
        fetchTheme();

        // Check global theme changes every 10 seconds
        const interval = setInterval(() => {
            fetchTheme();
        }, 10000);

        return () => clearInterval(interval);
    }, [fetchTheme]);

    // Admin changes global theme
    const updateTheme = async (mode) => {
        try {
            const response = await API.put("/theme", { mode });

            const updatedTheme =
                response.data.theme?.mode === "dark" ? "dark" : "light";

            setTheme(updatedTheme);
            applyTheme(updatedTheme);

            return true;

        } catch (error) {
            console.error("Update theme error:", error);
            throw error;
        }
    };

    return (
        <ThemeContext.Provider
            value={{
                theme,
                updateTheme,
                themeLoading
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    return useContext(ThemeContext);
};
