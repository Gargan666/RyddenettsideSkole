// main
async function header() {
    const header = document.getElementById("header")
    if (header) {
        const response = await fetch('html/partials/header.html');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        const partial = await response.text();
        header.innerHTML = partial;
        reconstructScripts();
    }
};

// helpers
async function reconstructScripts() {

    // reconstruct scripts, filtering for scripts included in partials
    const scripts = document.querySelectorAll("script");
    scripts.forEach(oldScript => {
        if (!oldScript.classList.contains("partial-script")) return;
        const newScript = document.createElement("script");

        [...oldScript.attributes].forEach(attr => {
            newScript.setAttribute(attr.name, attr.value);
        });

        newScript.textContent = oldScript.textContent;
        oldScript.replaceWith(newScript);
    });

}; 



header();