export default function ThemeToggle({ theme, toggleTheme }) {
    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
            <span className={`theme-toggle__icon ${theme === "dark" ? "theme-toggle__icon--sun" : "theme-toggle__icon--moon"}`}>
                {theme === "dark" ? "☀️" : "🌙"}
            </span>
        </button>
    );
}
