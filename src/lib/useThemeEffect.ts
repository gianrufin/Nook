import { useEffect } from "react";
import { useNookStore } from "../store/useNookStore";

export function useThemeEffect() {
  const themeChoice = useNookStore((s) => s.themeChoice);

  useEffect(() => {
    const root = document.documentElement;
    if (themeChoice === "auto") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", themeChoice);
    }
  }, [themeChoice]);
}
