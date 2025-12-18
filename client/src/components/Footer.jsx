import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer
      className={`text-center py-4 mt-auto ${isDark ? "text-light" : "text-dark"
        }`}
      style={{
        background: isDark ? "#020617" : "#f8fafc",
        transition: "all 0.3s ease",
        borderTop: `1px solid ${isDark ? "#1e293b" : "#e2e8f0"}`,
      }}
    >
      <p className="mb-0">
        &copy; {new Date().getFullYear()} MyPortfolio. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
