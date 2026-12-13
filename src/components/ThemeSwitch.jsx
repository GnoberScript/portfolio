import { FaRobot } from "react-icons/fa";

export default function ThemeSwitch({ theme, onThemeChange }) {
  const green = theme === "green";

  return (
    <button
      className="theme-switch"
      type="button"
      role="switch"
      aria-label="EgoDex green theme"
      aria-checked={green}
      data-theme={theme}
      title={
        green ? "Switch to original blue theme" : "Switch to EgoDex green theme"
      }
      onClick={() => onThemeChange(green ? "blue" : "green")}
    >
      <FaRobot aria-hidden="true" size={21} />
    </button>
  );
}
