let main = document.querySelector("main")
let btn = document.querySelector("button")
let timer = document.querySelector("#timer")
let overlay = document.querySelector("#overlay")
let scoree = document.querySelector("#score")

let time = 0;
let interval;
let score = 0;

let randomColor = () => {
    let r = Math.floor(Math.random() * 256)
    let g = Math.floor(Math.random() * 256)
    let b = Math.floor(Math.random() * 256)

    return `rgb(${r}, ${g}, ${b})`
}

let randomBox = () => {

    // Remove previous box
    main.innerHTML = ""

    let box = document.createElement("div")
    box.classList.add("box")

    box.style.backgroundColor = randomColor()

    main.append(box)

    let mainH = main.clientHeight - box.offsetHeight;
    let mainW = main.clientWidth - box.offsetWidth;

    let x = Math.random() * mainH
    let y = Math.random() * mainW

    box.style.top = x + 'px'
    box.style.left = y + 'px'

    box.addEventListener("click", () => {
        score += 1
        scoree.textContent = score

        box.remove()
    })
}

btn.addEventListener("click", () => {

    // Prevent multiple clicks
    if (btn.disabled) return;

    time = 0
    score = 0

    timer.textContent = time
    scoree.textContent = score

    main.innerHTML = ""
    overlay.style.display = "none"

    btn.disabled = true

    interval = setInterval(() => {

        time += 1
        timer.textContent = time

        if (time >= 10) {
            clearInterval(interval)
            main.innerHTML = ""
            overlay.style.display = "flex"

            setTimeout(() => {
                overlay.style.display = "none"
                time = 0
                score = 0

                timer.textContent = time
                scoree.textContent = score
                main.innerHTML = ""
                btn.disabled = false

            }, 3000)

        } else {
            randomBox()
        }
    }, 1000)
})
