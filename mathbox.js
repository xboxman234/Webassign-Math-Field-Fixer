document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("math-field")?.focus();
    document.querySelector("math-field").addEventListener("keydown", (f) => {
        if (f.key=="Enter"){
        console.log(document.querySelector("math-field").value)
        window.parent.postMessage({type:"latex",value:document.querySelector("math-field").value},"*")}
    })
})
