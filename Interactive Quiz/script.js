let student = {};

function registerUser(){

student = {

name:
document.getElementById("username").value,

email:
document.getElementById("email").value,

college:
document.getElementById("college").value,

branch:
document.getElementById("branch").value,

year:
document.getElementById("year").value,

};

if(
!student.name ||
!student.email ||
!student.college
){
alert(
"Please fill required fields"
);

return;
}

document
.getElementById("register")
.style.display =
"none";

document
.getElementById("choice-screen")
.style.display =
"flex";


}


let questions = [
{
question: "What is the capital of France?",
answers:[
{text:"Paris",correct:true},
{text:"London",correct:false},
{text:"Berlin",correct:false},
{text:"Madrid",correct:false}
]
},

{
question:
"What is the largest planet?",

answers:[
{text:"Earth",correct:false},
{text:"Jupiter",correct:true},
{text:"Saturn",correct:false},
{text:"Mars",correct:false}
]
},

{
question:
"Which is the smallest country?",

answers:[
{text:"Vatican City",correct:true},
{text:"Monaco",correct:false},
{text:"San Marino",correct:false},
{text:"Liechtenstein",correct:false}
]
},
{
question:
"What is the chemical symbol for water?",

answers:[
{text:"H2O",correct:true},
{text:"O2",correct:false},
{text:"CO2",correct:false},
{text:"NaCl",correct:false}
]
}
];

function saveQuestions() {

localStorage.setItem(
"quizQuestions",
JSON.stringify(questions)
);

}

function loadQuestions() {

const savedQuestions =
localStorage.getItem(
"quizQuestions"
);

if(savedQuestions){

questions =
JSON.parse(savedQuestions);

}

}

function playExistingQuiz(){

document.getElementById(
"choice-screen"
).style.display =
"none";

document.querySelector(
".app"
).style.display =
"block";

startQuiz();

}
function createOwnQuiz(){

document
.getElementById("choice-screen")
.style.display =
"none";

document
.querySelector(".creator")
.style.display =
"block";

}


const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
console.log(
questions[currentQuestionIndex]
);

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
    
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }
    else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});
startQuiz();



function addQuestion(){

const question =
document.getElementById("new-question").value;

const options = [
document.getElementById("option1").value,
document.getElementById("option2").value,
document.getElementById("option3").value,
document.getElementById("option4").value
];

const correct =
Number(
document.getElementById("correct").value
);

if(question.trim()==="" || options.some(option =>option.trim()==="")){
alert("Please fill all fields");
return;
}

const newQuestion = {
question,
answers:[
{
text:options[0],
correct:correct===1
},
{
text:options[1],
correct:correct===2
},
{
text:options[2],
correct:correct===3
},
{
text:options[3],
correct:correct===4
}
]
};

if(window.editingIndex !== undefined){

questions[window.editingIndex] =
newQuestion;

window.editingIndex =
undefined;

alert("Question Updated");

}else{

questions.push(newQuestion);

alert("Question Added");

}
saveQuestions();
renderQuestions();

document
.querySelectorAll(".creator input")
.forEach(input=>input.value="");

alert("Question Added");

document
.querySelector(".creator")
.style.display =
"none";

document
.querySelector(".app")
.style.display =
"block";

startQuiz();
}

loadQuestions();
renderQuestions();

function editQuestion(index){

const q = questions[index];

document.getElementById("new-question").value =
q.question;

document.getElementById("option1").value =
q.answers[0].text;

document.getElementById("option2").value =
q.answers[1].text;

document.getElementById("option3").value =
q.answers[2].text;

document.getElementById("option4").value =
q.answers[3].text;

const correctIndex =
q.answers.findIndex(
answer => answer.correct
);

document.getElementById("correct").value =
correctIndex + 1;

/* Remember which question is being edited */
window.editingIndex = index;

}

function deleteQuestion(index){

if(
confirm(
"Delete this question?"
)
){

questions.splice(index,1);

saveQuestions();

renderQuestions();

}

}

document.querySelector(
".app"
).style.display =
"none";





function renderQuestions(){

const list = document.getElementById("question-list");

if(!list) return;

list.innerHTML = "";

questions.forEach((q,index)=>{

const item = document.createElement("div");

item.innerHTML = `
<p>
<strong>${index + 1}.</strong>
${q.question}
</p>

<button onclick="editQuestion(${index})">
Edit
</button>

<button onclick="deleteQuestion(${index})">
Delete
</button>

<hr>
`;

list.appendChild(item);

});

}