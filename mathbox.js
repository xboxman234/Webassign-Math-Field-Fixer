document.addEventListener("DOMContentLoaded", () => {


    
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
    // mf.inlineShortcuts = {
    //     ...mf.inlineShortcuts,
    //     jhat: "\\mathbf{i}",
    //     ihat: mathmlToLatex("<math xmlns=&quot;http://www.w3.org/1998/Math/MathML&quot;><mi>&#x1D5F6;;</mi></math>"),

    //     khat: mathmlToLatex("<math xmlns=&quot;http://www.w3.org/1998/Math/MathML&quot;><mi>&#x1D5F8;</mi></math>")
    // }
    document.querySelector("math-field")?.focus();
    let thing = {}
    document.querySelector("math-field").addEventListener("keydown", (f) => {
        console.log(document.querySelector("math-field").getValue("latex"))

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
            window.parent.postMessage({checked:document.getElementById("checkbox").checked, type: "latex", value: `<math xmlns="http://www.w3.org/1998/Math/MathML">${returnValue}</math>`, othervalue: document.querySelector("math-field").getValue("latex") }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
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
//made by gemini, webassign uses propriatary mathML and translating it would be a pain
function mathmlToLatex(mathmlString) {
    mathmlString=mathmlString
    .replace("<mi>&#x1D5F6;</mi>","")
    .replace("<mi>&#x1D5F7;</mi>","")
    .replace("<mi>&#x1D5F8;</mi>","")

    const doc = new DOMParser().parseFromString(mathmlString, "text/html");
    const root = doc.querySelector("math") || doc.body;

    const FUNCTIONS = new Set([
        "arcsin", "arccos", "arctan", "sinh", "cosh", "tanh",
        "sin", "cos", "tan", "sec", "csc", "cot", "ln", "log", "lim"
    ]);

    function walk(node) {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent.trim();
        if (node.nodeType !== Node.ELEMENT_NODE) return "";

        const tag = node.tagName.toLowerCase();
        const kids = [...node.children].map(walk);

        switch (tag) {
            case "mfrac": return `\\frac{${kids[0] || ""}}{${kids[1] || ""}}`;
            case "msup": return `{${kids[0] || ""}}^{${kids[1] || ""}}`;
            case "msub": return `{${kids[0] || ""}}_{${kids[1] || ""}}`;
            case "msubsup": return `{${kids[0] || ""}}_{${kids[1] || ""}}^{${kids[2] || ""}}`;
            case "msqrt": return `\\sqrt{${kids.join("")}}`;
            case "mroot": return `\\sqrt[${kids[1] || ""}]{${kids[0] || ""}}`;
            case "mfenced": return `\\left(${kids.join(",")}\\right)`;
            case "mspace": return "";
            case "mo": {
                const op = node.textContent.trim();
                if (FUNCTIONS.has(op)) return `\\${op} `;
                if (op === "∫") return "\\int ";
                if (op === "∑") return "\\sum ";
                if (op === "∞") return "\\infty ";
                if (op === "⋅" || op === "×") return "\\cdot ";
                if (op === "−") return "-";
                if (op === "\u2061") return ""; // Invisible function-application operator
                return op;
            }
            case "mi": {
                const id = node.textContent.trim();
                if (FUNCTIONS.has(id)) return `\\${id} `;
                if (id === "π") return "\\pi ";
                if (id === "θ") return "\\theta ";
                return id;
            }
            default: {
                if (!kids.length) return node.textContent.trim();
                let joined = kids.join("");
                // Collapse split single-letter <mi>s</mi><mi>i</mi><mi>n</mi> sequences
                joined = joined.replace(
                    /(?<!\\)\b(arcsin|arccos|arctan|sinh|cosh|tanh|sin|cos|tan|sec|csc|cot|ln|log)\b/g,
                    "\\$1 "
                );
                return joined;
            }
        }
    }

    return walk(root);
}

//<math xmlns="http://www.w3.org/1998/Math/MathML"><mspace/><msubsup><mo>&#x222B;</mo><mrow/><mrow/></msubsup></math>
window.addEventListener("message", (e) => {
    if (e.data.type == "start") {
        document.querySelector("math-field").insert(mathmlToLatex(e.data.start))
    }
})
//<math xmlns=&quot;http://www.w3.org/1998/Math/MathML&quot;><mi>&#x1D5F6;</mi><mi>&#x1D5F7;</mi><mi>&#x1D5F8;</mi></math>
//<math xmlns=&quot;http://www.w3.org/1998/Math/MathML&quot;><mi>&#x1D5F6;</mi><mi>&#x1D5F7;</mi><mi>&#x1D5F8;</mi></math>