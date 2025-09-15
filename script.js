let buttons = document.querySelectorAll(".btn")
let input = document.querySelector(".input")

for(let btn of buttons) {
    btn.addEventListener("click", () => {
        let txt = btn.textContent;

        if(txt == "C") {
            input.value = "";
        } else if (txt == "=") {
            input.value= eval(input.value)
        } else {
            input.value = input.value+txt
        }
    })
} 