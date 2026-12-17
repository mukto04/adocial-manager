/** Shared by the client ThemeProvider and the server layout (keep this file free of "use client"). */
export const THEME_STORAGE_KEY = "adocial-theme";

/*
 * Runs in <head> before first paint so the page never flashes the wrong theme.
 * Keep in sync with applyTheme in components/providers/ThemeProvider.tsx.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem("${THEME_STORAGE_KEY}");var d=p==="dark"||((p!=="light")&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
