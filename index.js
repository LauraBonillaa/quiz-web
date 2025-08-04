const words = ["curso", "clase", "fruta", "tema"]
const user = []

let userInput = document.querySelector("#user")
const wordDiv = document.querySelector("#word")
const counter = document.querySelector("#counter")
const button = document.querySelector("#button")
const Randombutton = document.querySelector("#random-button")


function randomword(min, max) {
    const mini = Math.ceil(0)
    const maxi = Math.floor(3)

    return Math.floor(Math.random() * (maxi - mini + 1) + mini)
}



console.log(randomword(0, 3))

let randomNumber = randomword(0, 3)

console.log(words[randomNumber])

let GameWord = words[randomNumber]

wordDiv.innerText = GameWord;

Randombutton.addEventListener("click", (e) => {

    console.log("holi")
})

let userWord = userInput.value

button.addEventListener("click", (e) => {
    console.log(userInput.value);
    user.push(userInput.value)
    console.log('hola')
    console.log(user)

    function verify(userInput) {
        let result
        if (userWord === GameWord) {
            console.log("Ganaste")
            counter++

        } else {
            console.log("Perdiste")
            
        }
    }

    verify()
})





