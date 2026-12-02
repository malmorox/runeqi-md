import { FaSun } from "react-icons/fa";
import { HiMoon } from "react-icons/hi2";
import { useTheme } from "@hooks/useTheme";

export default function ThemeSwitcher() {
    const { theme, setTheme } = useTheme();

    return (
        <span className="theme-switch">
            <input
                type="checkbox"
                role="switch"
                aria-label="Dark theme"
                checked={theme === "dark"}
                onChange={e => setTheme(e.target.checked ? "dark" : "light")}
                className="theme-switch-input"
            />
            <span aria-hidden className="theme-switch-thumb">
                <FaSun size={14} className="theme-switch-sun" />
                <HiMoon size={14} className="theme-switch-moon" />
            </span>
        </span>
    );
}
