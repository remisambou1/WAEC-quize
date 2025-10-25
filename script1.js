const questiontext = document.querySelector('.questiontext');
const optionlist = document.querySelector('.options');
let questionCount =0;
let numberCount =0;
for (let index = 0; index < questions.length; index++) {
    questiontext.innerHTML = `<span >${questions[index].numb}. ${questions[index].question} </spn>`;
    numberCount=`<span >${questions[index].options[0]}</spn>
    <span >${questions[index].options[1]}</spn>
    <span >${questions[index].options[2]}</spn>
    <span >${questions[index].options[3]}</spn>`;
    optionlist.innerHTML=numberCount;
    
}
