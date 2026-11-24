console.log("WORKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS");
document.querySelectorAll(".mathtype-wrapper").forEach((badMathInput) => {
    badMathInput.addEventListener("click", (e) => {
        makeMathInput(badMathInput);
    })
    


})
document.addEventListener("click", (e) => {
    if (!e.target.closest(".mathtype-wrapper")) {
        document.getElementById("theOnlyGoodInput")?.remove();
    }
});
function makeMathInput(badMathInput) {
    document.getElementById("theOnlyGoodInput")?.remove();
    const box = document.createElement("iframe");
    box.src = chrome.runtime.getURL("mathbox.html");
    const rect = badMathInput.getBoundingClientRect();
    box.style.top = rect.bottom + window.scrollY + 5 + "px"
    box.style.left = rect.left + window.scrollX + "px";
    box.style.position = "absolute";
    box.style.height = "60px";
    box.style.zIndex = "999";
    box.id = "theOnlyGoodInput";
    document.body.appendChild(box);
   box.addEventListener("load", ()=>{
    box.contentWindow.focus();
   })
}