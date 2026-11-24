console.log("Script successfully injected type shi");
let badMathInput;

window.addEventListener("message", (e) => {
    console.log("message recived")
    console.log(badMathInput)
    console.log(e.data.value)
    if (e?.data.type == "latex") {
        console.log("test1")
        var dT = new DataTransfer();
        dT.setData("text/plain", e.data.value)
        var cE = new ClipboardEvent("paste", { clipboardData: dT, bubbles: true, cancelable: true })
        //document.activeElement.dispatchEvent(cE);
        badMathInput.querySelector("input").focus();
        badMathInput.querySelector("input").dispatchEvent(cE);
        document.getElementById("theOnlyGoodInput")?.remove();

    }
})

document.querySelectorAll(".mathtype-wrapper").forEach((BMI) => {
    BMI.addEventListener("click", (e) => {
        makeMathInput(BMI);
    })



})
document.addEventListener("click", (e) => {
    if (!e.target.closest(".mathtype-wrapper")) {
        document.getElementById("theOnlyGoodInput")?.remove();
        badMathInput.focus();
    }
});
function makeMathInput(BMI) {
    badMathInput = BMI;
    document.getElementById("theOnlyGoodInput")?.remove();
    const box = document.createElement("iframe");
    box.src = chrome.runtime.getURL("mathbox.html");
    const rect = BMI.getBoundingClientRect();
    box.style.top = rect.bottom + window.scrollY + 5 + "px"
    box.style.left = rect.left + window.scrollX + "px";
    box.style.position = "absolute";
    box.style.height = "100px";
    box.style.zIndex = "999";
    box.id = "theOnlyGoodInput";
    document.body.appendChild(box);
    /*box.addEventListener("load", () => {
        box.contentWindow.focus();
    })*/

}