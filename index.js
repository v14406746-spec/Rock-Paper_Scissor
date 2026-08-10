const player = document.getElementById(`player`)
const bot = document.getElementById(`computer`)
const result = document.getElementById(`result`)
const choices={
        rock:`🪨`,
        paper:`📃`,
        scissor:`✂️`
    };
function addto(gesture){
    const gestures = [`rock`,`paper`,`scissor`];
    
    const botchoice = gestures[Math.floor(Math.random() *3)];
    player.textContent = `🙍:${choices[gesture]}`
    bot.textContent = `🤖 :${choices[botchoice]}`;
    if (gesture === botchoice) {
        result.textContent = "IT'S A TIE! 🤝";
        result.style.color = "white";
    } else if (
        (gesture === 'rock' && botchoice === 'scissor') ||
        (gesture === 'paper' && botchoice === 'rock') ||
        (gesture === 'scissor' && botchoice === 'paper')
    ) {
        result.textContent = "YOU WIN! 🎉";
        result.style.color = "green";
    } else {
        result.textContent = "YOU LOSE! 🤖";
        result.style.color = "red";
    }

}