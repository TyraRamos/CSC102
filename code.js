// defines a function called getFortune
// this function uses const questionInput = document.getElementById('question') const fortuneDiv = document.getElementById('fortune') to select an html element with the ID heading which is question and fortune
// then it sets const question = questionInput.value.trim()
// as well as if (question === ""){ fortuneDiv.textContent = "please ask a question" return }
// when the function is called the content on the HTML element with the ID heading will be changed
// the const fortunes are the fortunes that can appear
// the const randomIndex allows for it to randomize
function getFortune(){
    const questionInput = document.getElementById('question')
    const fortuneDiv = document.getElementById('fortune')
    const question = questionInput.value.trim()
    if (question === ""){
        fortuneDiv.textContent = "please ask a question"
        return
    }

    const fortunes = [
        "it is certain",
        "it is decidedly so",
        "without a doubt",
        "yes - definitely",
        "you may rely on it",
        "as I see it, yes",
        "Most likely",
        "outlook good",
        "yes",
        "signs point to yes",
        "reply hazy, try again",
        "ask again later",
        "better not tell you now",
        "cannot predict now",
        "concentrate and ask again",
        "don't count on it",
        "my reply is no",
        "outlook not so good",
        "very doubtful"
    ]

    const randomIndex = Math.floor(Math.random() * fortunes.length)
    fortuneDiv.textContent = fortunes[randomIndex]
}