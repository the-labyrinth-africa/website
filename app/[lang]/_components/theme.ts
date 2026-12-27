export const themeStorageKey = "theme";

/* Runs before first paint. A stored choice wins, otherwise the system setting applies. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${themeStorageKey}")}catch(e){}
if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";
document.documentElement.dataset.theme=t})()`;
