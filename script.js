const startbtn = document.querySelector('.start');
const popupinfo = document.querySelector('.popup-info');
const exitbtn = document.querySelector('.exit-btn');
const main = document.querySelector('.main');
const endquize = document.querySelector('.endQuiz-btn');
const continueBtn = document.querySelector('.continue-btn');
const quizsection = document.querySelector('.quiz-section');
const quizbox = document.querySelector('.quiz-box');
const resultbox = document.querySelector('.result-box');
const tryAgain = document.querySelector('.tryAgain-btn');
const goHome = document.querySelector('.goHome-btn');
const previous = document.querySelector('.previous-btn');



startbtn.onclick = () => {
	popupinfo.classList.add('active');
	main.classList.add('active');
}
endquize.onclick = () => {
	quizsection.classList.remove('active')
	questionCount = 0;
	questionNum = 1;
	userScore = 0;
	showQuestions(questionCount);
	questionCounter(questionNum);
	headerscore();
}
exitbtn.onclick = () => {
	popupinfo.classList.remove('active');
	main.classList.remove('active');

}
continueBtn.onclick = () => {
	quizsection.classList.add('active');
	popupinfo.classList.remove('active');
	main.classList.remove('active');
	quizbox.classList.add('active');
	showQuestions(0);
	questionCounter(1);
	headerscore();

}

tryAgain.onclick = () => {
	quizbox.classList.add('active');
	resultbox.classList.remove('active');
	nextBnt.classList.remove('active');

	questionCount = 0;
	questionNum = 1;
	userScore = 0;
	showQuestions(questionCount);
	questionCounter(questionNum);

	headerscore();

}

goHome.onclick = () => {
	quizsection.classList.remove('active');
	resultbox.classList.remove('active');
	nextBnt.classList.remove('active');

	questionCount = 0;
	questionNum = 1;
	userScore = 0;
	showQuestions(questionCount);
	questionCounter(questionNum);
	headerscore();
}

let questionCount = 0;
let questionNum = 1;
let userScore = 0;



const nextBnt = document.querySelector('.next-btn');
nextBnt.onclick = () => {
	if (questionCount < questions.length - 1) {
		questionCount++;
		showQuestions(questionCount);

		questionNum++;
		questionCounter(questionNum);
		nextBnt.classList.remove('active');

	}
	else {
		showResultBox();
	}


}

previous.onclick = () => {
	if (questionCount = questionNum && questionCount >!1 && questionNum>!1) {
		questionCount--;
		showQuestions(questionCount);

		questionNum--;
		questionCounter(questionNum );
		nextBnt.classList.remove('active');
		
	}
	else{
		
		
	}
}
const optionlist = document.querySelector('.option-list');

//getting questions and options from array
function showQuestions(index) {
	const questionText = document.querySelector('.question-text');
	questionText.textContent = `${questions[index].numb}. ${questions[index].question}`;

	let optionTag =
		`<div class="option"><span>${questions[index].options[0]}</span></div>
	<div class="option"><span>${questions[index].options[1]}</span></div>
	<div class="option"><span>${questions[index].options[2]}</span></div>
	<div class="option"><span>${questions[index].options[3]}</span></div>`;

	optionlist.innerHTML = optionTag;

	const option = document.querySelectorAll('.option');
	for (let i = 0; i < option.length; i++) {
		option[i].setAttribute('onclick', 'optionSelected(this)');
	}

}

//Selecting the correct answer
function optionSelected(answer1) {
	let userAnswer = answer1.textContent;
	let correctAnswer = questions[questionCount].answer;
	let allOptions = optionlist.children.length;

	if (userAnswer == correctAnswer) {
		answer1.classList.add('correct');
		userScore += 1;
		headerscore();
	}
	else {
		answer1.classList.add('incorrect');

		//if answer, outo selected correct answer
		for (let i = 0; i < allOptions; i++) {
			if (optionlist.children[i].textContent == correctAnswer) {
				optionlist.children[i].setAttribute('class', 'option correct');
			}
		}
	}

	//If has selected, disable all options
	for (let i = 0; i < allOptions; i++) {
		optionlist.children[i].classList.add('disabled');
	}

	nextBnt.classList.add('active');

}

// display the number of questions selected
function questionCounter(index) {
	const questionTotal = document.querySelector('.question-total');
	questionTotal.textContent = `${index} of ${questions.length} Questions`;
}

// Display the total number os scores out of 
// total number correct answers
function headerscore() {
	const headerScoreText = document.querySelector('.header-score');
	headerScoreText.textContent = `Score: ${userScore} / ${questions.length}`;
}

function showResultBox() {
	quizbox.classList.remove('active');
	resultbox.classList.add('active');

	const scoreText = document.querySelector('.score-text')
	scoreText.textContent = `Your score is ${userScore} out of ${questions.length}`;

	const circularprogress = document.querySelector('.circular-progress');
	const progressvalue = document.querySelector('.progress-value');

	let progressStartValue = -1;
	let progressEndvalue = (userScore / questions.length) * 100;
	let speed = 20;

	let progress = setInterval(() => {
		progressStartValue++;
		progressvalue.textContent = `${progressStartValue}%`;
		circularprogress.style.background = `conic-gradient(#c40094 ${progressStartValue * 3.6}deg, rgba(255,255,255, .1) 0deg)`;
		if (progressStartValue == progressEndvalue) {
			clearInterval(progress);
		}
	}, speed);
}
var index = 1;
let index1 = "";
index1 = `${index} of ${quesions.length} Questions`;
console.log(index1);