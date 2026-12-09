import { useEffect, useState } from "react";

function themeInitial() {
  const enregistre = localStorage.getItem("theme");
  return enregistre || "sombre";
}

export default function useTheme() {
  const [theme, setTheme] = useState(themeInitial);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  const basculer = () => setTheme((actuel) => actuel === "sombre" ? "clair" : "sombre");
  return { theme, basculer };
}
