document.addEventListener("DOMContentLoaded", () => {
    window.addEventListener("load", sendHeight)
    new ResizeObserver(sendHeight).observe(document.body)


    
    document.querySelector("math-field")?.focus();
    document.querySelector("math-field").addEventListener("keydown", (f) => {
        if (f.key == "Enter") {
            console.log(document.querySelector("math-field").value)
            let returnValue = document.querySelector("math-field").getValue("math-ml")
            returnValue = returnValue.replace(/\?/g, "<mrow/>");
            returnValue = returnValue.replace(/[^\x00-\x7F]/g, (ch) => {
                return "&#x" + ch.codePointAt(0).toString(16).toUpperCase() + ";";
            });
            console.log(returnValue);
            window.parent.postMessage({ type: "latex", value: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mspace/>${returnValue}</math>`, othervalue: document.querySelector("math-field").getValue("latex") }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
        }
        if (f.key == "Backspace") {
            if (document.querySelector("math-field").value == "" && f.key == "Backspace") {
                window.parent.postMessage({ type: "remove" }, "https://www.webassign.net/web/Student/Assignment-Responses/*")

            }
        }
        if (f.key == "Escape") {
            window.parent.postMessage({ type: "remove" }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
        }
    })
})
function sendHeight() {
    const height = document.documentElement.scrollHeight;
    window.parent.postMessage({ type: "resize", height: height }, "https://www.webassign.net/web/Student/Assignment-Responses/*")
}


//<math xmlns="http://www.w3.org/1998/Math/MathML"><mspace/><msubsup><mo>&#x222B;</mo><mrow/><mrow/></msubsup></math>