console.log("main world script init");

window.addEventListener("message", (e) => {
    //make sure it comes from the same window

    if (e?.data.type == "latex") {
        console.log("MAIN WORLD RECIEVED LATED:", e.data.othervalue)
        //console.log(window.mathTypeEditor[document.querySelector(".mathtype.mtOpen")])

        document.activeElement.click();
        setTimeout(() => {
            const ed = window.mathTypeEditor[document.querySelector(".mathtype.mtOpen").dataset.type];
            ed.editorModel.setLaTeX(e.data.othervalue);
        //document.activeElement.click();

        }, 700);
    }
});