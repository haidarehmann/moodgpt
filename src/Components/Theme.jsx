import { useState, useEffect } from "react";
import { MdOutlineLightMode, MdOutlineDarkMode } from "react-icons/md";
import "./theme.css";

function Theme() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const body = document.body;

    if (darkMode) {
      body.classList.add("dark");
      body.classList.remove("light");
    } else {
      body.classList.add("light");
      body.classList.remove("dark");
    }
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="theme-toggle">
      {!darkMode ? (
        <MdOutlineLightMode
          className="theme-icon"
          onClick={() => setDarkMode(true)}
        />
      ) : (
        <MdOutlineDarkMode
          className="theme-icon"
          onClick={() => setDarkMode(false)}
        />
      )}
    </div>
  );
}

export default Theme;
