document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("math-field")?.focus();
    document.querySelector("math-field").addEventListener("keydown", (f) => {
        if (f.key=="Enter"){
        console.log(document.querySelector("math-field").value)
        let returnValue = document.querySelector("math-field").getValue("math-ml")
        returnValue=returnValue.replace(/\?/g, "<mrow/>");
        returnValue = returnValue.replace(/[^\x00-\x7F]/g, (ch) => {
    return "&#x" + ch.codePointAt(0).toString(16).toUpperCase() + ";";
  });
  console.log(returnValue);
        window.parent.postMessage({type:"latex",value:`<math xmlns="http://www.w3.org/1998/Math/MathML"><mspace/>${returnValue}</math>`},"*")}
    })
})
//<math xmlns="http://www.w3.org/1998/Math/MathML"><mspace/><msubsup><mo>&#x222B;</mo><mrow/><mrow/></msubsup></math>