document.addEventListener("DOMContentLoaded", () => {
   

    document.getElementById("definitions").addEventListener("click", (f) => {
        if (document.querySelector(".greek-table").style.display == "none") {
            document.querySelector(".greek-table").style.display = "inline"
            window.parent.postMessage({ type: "resize", height: document.getElementById("definitions").getBoundingClientRect().bottom }, "https://www.webassign.net/web/Student/Assignment-Responses/*")

        } else {
            document.querySelector(".greek-table").style.display = "none";
            console.log(document.getElementById("definitions").getBoundingClientRect().bottom)
            console.log(document.body.scrollHeight)
            window.parent.postMessage({ type: "resize", height: document.getElementById("definitions").getBoundingClientRect().bottom }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
            console.log(document.getElementById("definitions").getBoundingClientRect().bottom)
            console.log(document.body.scrollHeight)
        }
    })
    var currentVal = "";
    window.addEventListener("load", sendHeight)
    const observer = new MutationObserver((mutationList, observer) => {
        console.log("mutationlist:")
        for (const mutation of mutationList) {
            //console.log(mutation.addedNodes[0].firstElementChild.scrollHeight)
            //console.log(document.documentElement.scrollHeight)
            console.log("fires")
            window.parent.postMessage({ type: "resize", height: mutation.addedNodes[0]?.firstElementChild?.scrollHeight + 30 }, "https://www.webassign.net/web/Student/Assignment-Responses/*")

        }
    });
    //const bodyObserver = new ResizeObserver(sendHeight)
    //bodyObserver.observe(document.body)
    console.log("testing shadow root");
    console.log(document.querySelector("math-field").shadowRoot.firstElementChild.querySelector(".ML__menu-toggle"));
    observer.observe(document.querySelector("math-field").shadowRoot.firstElementChild.querySelector(".ML__menu-toggle"), { childList: true });
    document.querySelector("math-field").mathModeSpace = '\\: ';
    var mf = document.querySelector("math-field");
    mf.keybindings = [
        ...mf.keybindings.filter((kb) => kb.key !== '[Tab]'),
        {
            key: '[Tab]',
            command: 'moveAfterParent', // steps out of fractions, exponents, parens, etc.
        },
    ];

    mf.smartSuperscript = false;
    // Takes each greek letter and removes its 'after' thing
    // which means it will transform after anything
    const GREEK_COMMANDS = new Set([
        '\\alpha', '\\beta', '\\gamma', '\\delta', '\\epsilon', '\\varepsilon',
        '\\zeta', '\\eta', '\\theta', '\\vartheta', '\\iota', '\\kappa',
        '\\varkappa', '\\lambda', '\\mu', '\\nu', '\\xi', '\\omicron',
        '\\pi', '\\varpi', '\\rho', '\\varrho', '\\sigma', '\\varsigma',
        '\\tau', '\\upsilon', '\\phi', '\\varphi', '\\chi', '\\psi', '\\omega',
        '\\Gamma', '\\Delta', '\\Theta', '\\Lambda', '\\Xi', '\\Pi',
        '\\Sigma', '\\Upsilon', '\\Phi', '\\Psi', '\\Omega',
    ]);

    const shortcuts = { ...mf.inlineShortcuts };

    for (const [key, def] of Object.entries(shortcuts)) {
        const val = typeof def === 'string' ? def : def?.value;

        if (GREEK_COMMANDS.has(val)) {
            shortcuts[key] = val; // Strips `after` so it works after anything
        }
    }
    //<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x1D5F6;</mi><mi>&#x3C7;</mi><mi>&#x3D5;</mi><mi>&#x3B7;</mi><mi>&#x3C0;</mi></math>
    //<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x1D5F6;</mi></math>
    //<math xmlns="http://www.w3.org/1998/Math/MathML"><mspace/><mi mathvariant="bold">i</mi><mo mathvariant="bold">&#xA0;</mo><mi mathvariant="bold">&#x1D5F6;</mi></math>
    //<math xmlns="http://www.w3.org/1998/Math/MathML"><mi mathvariant="bold">i</mi><mo mathvariant="bold">&#xA0;</mo><mi mathvariant="bold-italic">&#x1D5F6;</mi></math>
    //<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x1D5F6;</mi><mi>&#x1D5F7;</mi><mi>&#x1D5F8;</mi></math>
    mf.inlineShortcuts = shortcuts;
    //<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x1D5F6;</mi><mo>&#xA0;</mo></math>
    //$$ \mathbf{i}\:\mathbf{j}\:\mathbf{k} $$
    //<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x1D5F6;</mi><mspace width="0.2222222222222222em"/><mi>&#x1D5F7;</mi><mspace width="0.2222222222222222em"/><mi>&#x1D5F8;</mi><mi>&#x1D5F6;</mi><mi>&#x1D5F7;</mi><mi>&#x1D5F8;</mi></math>
    mf.inlineShortcuts = {
        ...mf.inlineShortcuts,
        jhat: "\\mathbf{j}",
                ihat: "\\mathbf{i}",

        khat: "\\mathbf{k}"
    }
    document.querySelector("math-field")?.focus();
    let thing = {}
    document.querySelector("math-field").addEventListener("keydown", (f) => {

        if (f.key == "Enter") {
            console.log(document.querySelector("math-field").value)
            let returnValue = document.querySelector("math-field").getValue("math-ml")
            returnValue = returnValue.replaceAll('<mo>&#8290;</mo>', "")
            //window.alert(returnValue)
            returnValue = returnValue.replaceAll("\u2212", "-");
            returnValue = returnValue.replace(/\?/g, "<mrow/>");
            returnValue = returnValue.replace(/[^\x00-\x7F]/g, (ch) => {
                return "&#x" + ch.codePointAt(0).toString(16).toUpperCase() + ";";
            });
            //window.alert(returnValue);
            returnValue = returnValue.replaceAll('<mi mathvariant="bold">i</mi>', '<mi>&#x1D5F6;</mi>')
            returnValue = returnValue.replaceAll('<mi mathvariant="bold">j</mi>', '<mi>&#x1D5F7;</mi>')
            returnValue = returnValue.replaceAll('<mi mathvariant="bold">k</mi>', '<mi>&#x1D5F8;</mi>')
            returnValue = returnValue.replaceAll('<mspace width="0.2222222222222222em"/>', "")
            //<mo>&#x2062;</mo>
            //<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>2</mn><mi>v</mi><mi>&#x1D5F6;</mi><mo>+</mo><mn>7</mn><mo>&#x2062;</mo><mi>&#x1D5F8;</mi></math>
            //window.alert(returnValue);
            window.parent.postMessage({ type: "latex", value: `<math xmlns="http://www.w3.org/1998/Math/MathML">${returnValue}</math>`, othervalue: document.querySelector("math-field").getValue("latex") }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
        }

        if (f.key == "Escape") {
            window.parent.postMessage({ type: "remove" }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
        }
        currentVal = document.querySelector("math-field").value;
        console.log(currentVal)
    }, thing)
})
window.addEventListener("keydown", (f) => {
    if (f.key == "Backspace" && !f.repeat) {
        if (document.querySelector("math-field").value == "") {
            window.parent.postMessage({ type: "remove" }, "https://www.webassign.net/web/Student/Assignment-Responses/*")

        }
    }
}, { capture: true })
function sendHeight() {
    const height = document.documentElement.scrollHeight;
    window.parent.postMessage({ type: "resize", height: height }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
}


//<math xmlns="http://www.w3.org/1998/Math/MathML"><mspace/><msubsup><mo>&#x222B;</mo><mrow/><mrow/></msubsup></math>