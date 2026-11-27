console.log("Script successfully injected type shi");
let badMathInput;

window.addEventListener("message", (e) => {
    console.log("message recived")
    console.log(badMathInput)
    console.log("mathml:" + e.data.value)
    console.log("latex:" + e.data.othervalue)
    if (e?.data.type == "latex") {
        console.log("mathml recieved from my input")
        badMathInput.nextElementSibling.value = e.data.value;
        document.getElementById("theOnlyGoodInput")?.remove();
        setTimeout(() => {

            badMathInput.firstElementChild.firstElementChild.click()


        }, 500)



    } if (e?.data.type == "remove") {
        console.log("ran remove")
        document.getElementById("theOnlyGoodInput")?.remove();
        badMathInput.firstElementChild.firstElementChild.click()

    }
    if(e?.data.type=="resize"){
        console.log("RESEIZE")
        document.getElementById("theOnlyGoodInput").style.height=e.data.height+"px";
    }
})

document.querySelectorAll(".mathtype-wrapper").forEach((BMI) => {

    BMI.addEventListener("click", (e) => {
        if (e.isTrusted) {
            makeMathInput(BMI);
        }
    })




})
document.querySelectorAll('[value="Submit Answer"]').forEach((e) => {
    e.value = "Submit Answer (or press enter)"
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
    box.addEventListener('load', () => {
        console.log("test")
        box.focus();
        box.contentWindow.focus();
    });
    box.src = chrome.runtime.getURL("mathbox.html");
    const rect = BMI.getBoundingClientRect();
    box.style.top = rect.bottom + window.scrollY + 5 + "px"
    box.style.left = rect.left + window.scrollX + "px";
    box.style.position = "absolute";
    box.style.height = "100px";
    box.style.zIndex = "999";
    box.id = "theOnlyGoodInput";
    setTimeout(() => {
        document.body.appendChild(box);

    }, 500);
    

}