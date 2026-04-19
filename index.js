
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


const questions = [
  {
    question: "Which language is used for web styling?",
    options: ["1. HTML", "2. CSS", "3. Python"],
    answer: 2
  },
  {
    question: "What does CLI stand for?",
    options: ["1. Command Line Interface", "2. Central Line Input", "3. Control Level Item"],
    answer: 1
  }
];

let score = 0;
let currentQuestionIndex = 0;

//Timer
function startTimer(seconds, callback) {
  const timer = setTimeout(() => {
    console.log("\nTime's up!");
    callback(true); 
  }, seconds * 2000);
  return timer;
}

//Questions
function askQuestion() {
  if (currentQuestionIndex >= questions.length) {
    return endGame();
  }

  const q = questions[currentQuestionIndex];
  console.log(`\nQuestion ${currentQuestionIndex + 1}: ${q.question}`);
  q.options.forEach(opt => console.log(opt));

  const timer = startTimer(10, (isTimeout) => {
    if (isTimeout) {
      currentQuestionIndex++;
      askQuestion();
    }
  });

  rl.question("Your answer (number): ", function(userAnswer) {
    clearTimeout(timer);
    
    //Answer
    if (parseInt(userAnswer) === q.answer) {
      console.log("Correct!");
      score++;
    } else {
      console.log(`Wrong.The correct answer was ${q.answer}`);
    }

    currentQuestionIndex++;
    askQuestion();
  });
}

//End
function endGame() {
  console.log("\n--- Game Over ---");
  console.log(`Your final score is: ${score}/${questions.length}`);
  
  
  const summary = questions.map((q, i) => `Q${i+1}: ${q.question}`);
  console.log("Questions reviewed:", summary);
  
  rl.close();
}


console.log("Welcome to the Trivia CLI!");
askQuestion();