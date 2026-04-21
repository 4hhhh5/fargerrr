// 1. Koble variablene til HTML-elementene (bruk de du har)
const farger = {
    'b': { el: document.querySelector('#blå'), hex: "#1a3b5c" },
    'c': { el: document.querySelector('#cyan'), hex: "#f7e7ce" },
    'd': { el: document.querySelector('#demin'), hex: "#c08081" },
    'e': { el: document.querySelector('#eplegrønn'), hex: "#44d7a8" },
    'f': { el: document.querySelector('#fiolet'), hex: "#fc8eac" },
    'g': { el: document.querySelector('#grønn'), hex: "#ffd700" },
    'h': { el: document.querySelector('#hvit'), hex: "#e3d3b0" },
    'i': { el: document.querySelector('#indigo'), hex: "#282c34" },
    'j': { el: document.querySelector('#jade'), hex: "#00a86b" }, // Lagt til J
    'k': { el: document.querySelector('#kobloblå'), hex: "#d1b399" },
    'l': { el: document.querySelector('#lilla'), hex: "#e6e6fa" },
    'm': { el: document.querySelector('#magenta'), hex: "#191970" },
    'n': { el: document.querySelector('#nattblå'), hex: "#ad6d2f" },
    'o': { el: document.querySelector('#oransje'), hex: "#ffa500" }, // Lagt til O
    'p': { el: document.querySelector('#plomme'), hex: "#005f69" },
    'q': { el: document.querySelector('#quartz'), hex: "#f7cac9" },
    'r': { el: document.querySelector('#rød'), hex: "#b7410e" },
    's': { el: document.querySelector('#svart'), hex: "#9c9f84" },
    't': { el: document.querySelector('#turkis'), hex: "#e2725b" },
    'u': { el: document.querySelector('#ultramarin'), hex: "#635147" },
    'v': { el: document.querySelector('#vinrød'), hex: "#242145" },
    'w': { el: document.querySelector('#wenge'), hex: "#d5691e" },
    'x': { el: document.querySelector('#xanthic'), hex: "#738678" },
    'y': { el: document.querySelector('#ynk'), hex: "#15317e" },
    'z': { el: document.querySelector('#zaffre'), hex: "#7c7d7e" },
    'æ': { el: document.querySelector('#ærfuglblå'), hex: "#6d6875" },
    'ø': { el: document.querySelector('#ørkenbrun'), hex: "#e3e3e3" },
    'å': { el: document.querySelector('#åkergul'), hex: "#4a1012" }
};

// 2. Én funksjon som lytter etter tastetrykk
window.addEventListener('keydown', (event) => {
    const tast = event.key.toLowerCase(); // Henter bokstaven du trykket
    if (farger[tast]) {
        document.body.style.backgroundColor = farger[tast].hex;
    }
});

// 3. Legg til klikk-funksjon på hvert enkelt element
Object.values(farger).forEach(objekt => {
    if (objekt.el) { // Sjekker at elementet faktisk finnes i HTML-en din
        objekt.el.addEventListener('click', () => {
            document.body.style.backgroundColor = objekt.hex;
        });
    }
});
