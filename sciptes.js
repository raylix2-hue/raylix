  const div = document.getElementById("texteACopier");

  div.addEventListener("click", () => {
    // Crée un textarea temporaire pour copier le texte
    const textarea = document.createElement("textarea");
    textarea.value = div.textContent;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy"); // Copie le texte
    document.body.removeChild(textarea);
    alert("Texte copié ❤️ !"); // Message facultatif
  });

  tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'primary-dark': '#1a1a1a',
                    },
                }
            }
        }