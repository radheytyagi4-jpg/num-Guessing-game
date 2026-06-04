let randomNumber = Math.floor(Math.random()* 50+1);
const submit = document.querySelector('#subt');
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining =document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevGuess = [];
let numGuess =1;

let playGame = true;

if(playGame){
    submit.addEventListener(('click'),function(event){
        event.preventDefault();
        const guess = parseInt(userInput.value);
        validateGuess(guess);
    });
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert('enter valid Num')
    } else if(guess <0 ){
        alert('enter a num greater tham 1')
    } else if(guess >50){
        alert('enter a num lesser than 50')
    } else{
        prevGuess.push(guess);
        if(numGuess===5){
            displayGuess(guess)
            displayMesage(`Game over the Random num was ${randomNumber}`)
            endGame()
        }else{
            displayGuess(guess) 
            checkGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess === randomNumber){
        displayMesage( `you guessed it right`)
        endGame()
    } else if(guess < randomNumber){
        displayMesage(`Number is too low`)
    } else if(guess > randomNumber){
        displayMesage( `number is too high`)
    }
}
function displayGuess(guess){
    userInput.value = '';
    guessSlot.innerHTML += `${guess};`;
    numGuess++;
    remaining.innerHTML=`${6-numGuess}`;;
}
function displayMesage(message){
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}
function endGame(){
    userInput.value='';
    userInput.setAttribute('disabled','');
    p.classList.add('button');
    p.innerHTML = `<h2 id="nemGame">Start new Game</h2>`;
    startOver.appendChild(p);
    playGame = false;
    setTimeout(newGame, 1000);

    // newGame();
}
function newGame(){
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener(('click'), function(event){
        event.preventDefault();
        randomNumber = parseInt(Math.floor(Math.random() *50 +1));
        prevGuess =[];
        numGuess =1;
        guessSlot.innerHTML = '';
        remaining.innerHTML = `${6 -numGuess}`;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);
        
        playGame=true;
    })
}