const yesBtn=document.getElementById("yesBtn");
const firstBox=document.getElementById("first");
const secondBox=document.getElementById("second");
const nextBtn=document.getElementById("nextBtn");
const thirdBox=document.getElementById("third");
const basic=document.getElementById("1");
const medium=document.getElementById("2");
const advance=document.getElementById("3");
const ques=document.getElementById("ques");
const option=document.getElementById("options");
const fourthBox=document.getElementById("fourth");
const nextQuesBtn=document.getElementById("nextQuesBtn");
const prevQuesBtn=document.getElementById("prevQuesBtn");
const submit=document.getElementById("submit");
const scoreBox=document.getElementById("score");

yesBtn.addEventListener("click",()=>{
    firstBox.style.display="none";
    secondBox.style.display="block";
});

nextBtn.addEventListener("click",()=>{
    secondBox.style.display="none";
    thirdBox.style.display="block";
});

const basicQues=[
    // index 0
    {
        question:"What does HTML stand for?",
        options:[
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Transfer Machine Language",
            "Home Tool Markup Language"
        ],
        answer:"Hyper Text Markup Language"
    },
    // index 1
    {
        question:"Which tag is used for the largest heading?",
        options:[
            "<p>",
            "<h1>",
            "<div>",
            "<span>"
        ],
        answer:"<h1>"
    },
    // index 2
    {
        question:"Which language is used for styling web pages?",
        options:[
            "HTML",
            "CSS",
            "JAVA",
            "PYTHON"
        ],
        answer:"CSS"
    },
    // index 3
    {
        question:"Which method is used to select an element by ID?",
        options:[
            "getElementById()",
            "getById()",
            "queryId()",
            "selectId()"
        ],
        answer:"getElementById()"
    },
    // index 4
    {
        question:"Which keyword declares a block-scoped variable?",
        options:[
            "var",
            "let",
            "define",
            "value"
        ],
        answer:"let"
    },
    // index 5
    {
        question:'What is the output of:\nconsole.log(typeof "Hello");',
        options:[
            "string",
            "number",
            "object",
            "boolean"
        ],
        answer:"string"
    },
    // index 6
    {
        question:"Which array method adds an element at the end?",
        options:[
            "shift()",
            "unshift()",
            "push()",
            "pop()"
        ],
        answer:"push()"
    },
    // index 7
    {
        question:"Which event occurs when a button is clicked?",
        options:[
            "submit",
            "change",
            "click",
            "load"
        ],
        answer:"click"
    },
    // index 8
    {
        question:'What is the output?\nconsole.log(2 + "2");',
        options:[
            "4",
            "22",
            "Error",
            "undefined"
        ],
        answer:"22"
    },
    // index 9
    {
        question:"Which operator checks value and datatype?",
        options:[
            "==",
            "=",
            "===",
            "!="
        ],
        answer:"==="
    },
];

const mediumQues=[

    {
        question:"What is the output?",
        options:[
            "JSON.parse()",
            "JSON.stringify()",
            "parseJSON()",
            "objectJSON()"
        ],
        answer:"JSON.parse()"
    },
    {
        question:"What is a Promise in JavaScript?",
        options:[
            "A loop",
            "An object representing an asynchronous operation",
            "An array",
            "A function"
        ],
        answer:"An object representing an asynchronous operation"
    },
    {
        question:"Which company developed JavaScript?",
        options:[
            "Apple",
            "Google",
            "Netscape",
            "Microsoft"
        ],
        answer:"Netscape"
    },
    {
        question:"What is the output? \n console.log(true + 1);",
        options:[
            "1",
            "2",
            "true",
            "Error"
        ],
        answer:"2"
    },
    {
        question:"What is a Promise?",
        options:[
            "Loop",
            "Array",
            "Object for asynchronous operations",
            "Event"
        ],
        answer:"Object for asynchronous operations"
    },
    {
        question:"Which keyword is used for asynchronous functions?",
        options:[
            "async",
            "await",
            "promise",
            "defer"
        ],
        answer:"async"
    },
    {
        question:`What is the output? \n console.log([] == false);`,
        options:[
            "true",
            "false",
            "undefined",
            "Error"
        ],
        answer:"true"
    },
    {
        question:`What is the output? \n console.log(typeof null);`,
        options:[
            "null",
            "object",
            "undefined",
            "string"
        ],
        answer:"object"
    },
    {
        question:"Which method creates a new array without modifying the original?",
        options:[
            "splice()",
            "push()",
            "slice()",
            "pop()"
        ],
        answer:"slice()"
    },
    {
        question:"What is closure in JavaScript?",
        options:[
            "CSS feature",
            "Function with access to outer scope",
            "Loop",
            "Object"
        ],
        answer:"Function with access to outer scope"
    },
    {
        question:"Which operator is called the spread operator?",
        options:[
            ". . .",
            "...",
            "=>",
            ",,,"
        ],
        answer:"..."
    }

];

const advanceQues=[

    {
        question:`What is the output? \n let a = {}; \n let b = a; \n b.name = "JS"; \n console.log(a.name);`,
        options:[
            "undefined",
            "JS",
            "Error",
            "null"
        ],
        answer:"JS"
    },
    {
        question:`What is the output? \n console.log([] + []);`,
        options:[
            "[]",
            "0",
            `""`,
            "undefined"
        ],
        answer:`""`
    },
    {
        question:`What is the output? \n for(var i=0;i<3;i++){ \n setTimeout(()=>{ \n console.log(i); \n },0); \n }`,
        options:[
            "012",
            "123",
            "333",
            "Error"
        ],
        answer:"333"
    },
    {
        question:`What is the output? \n console.log(1 + "2" + 3);`,
        options:[
            "6",
            "123",
            "15",
            "Error"
        ],
        answer:"123"
    },
    {
        question:`Which method creates a deep copy of a simple object? \n const copy = JSON.parse(JSON.stringify(obj));`,
        options:[
            "Shallow Copy",
            "Deep Copy",
            "Spread Copy",
            "Reference Copy"
        ],
        answer:"Deep Copy"
    },
    {
        question:`What is the output? \n Promise.resolve() \n .then(()=>console.log("A")); \n console.log("B");`,
        options:[
            "AB",
            "BA",
            "A",
            "B"
        ],
        answer:"BA"
    },
    {
        question:`What is the output? \n const arr = [1,2,3]; \n const result = arr.map(num => { \n if(num > 1) return num * 2; \n }); \n console.log(result);`,
        options:[
            "[246]",
            "[undefined,4,6]",
            "[4,6]",
            "Error"
        ],
        answer:"[undefined,4,6]"
    },
    {
        question:`What is the output? \n const obj = { \n name: "JS", \n getName() { \n return this.name; \n } \n }; \n const fn = obj.getName; \n console.log(fn());`,
        options:[
            "JS",
            "undefined",
            "null",
            "Error"
        ],
        answer:"undefined"
    },
    {
        question:`What is the output? \n console.log(NaN === NaN);`,
        options:[
            "true",
            "false",
            "undefined",
            "Error"
        ],
        answer:"false"
    },
    {
        question:`const arr = [1, 2, 3, 4]; \n const result = arr.filter(num => num % 2 === 0) \n .map(num => num * 2); \n console.log(result);`,
        options:[
            "[2,4]",
            "[4,8]",
            "[1,2,3,4]",
            "Error"
        ],
        answer:"[4,8]"
    }
    
];

let currIdx=0;
let currentQuiz=[];
let count=0;
let selectedAns=[];

function loadQuestion(){
    const current=currentQuiz[currIdx];
    ques.innerText=`Question ${currIdx+1}. ${current.question}`;
    option.innerHTML="";
    current.options.forEach(element => {
        const btn=document.createElement("button");
        btn.className="optionBtn";
        btn.innerText=element;
        if(selectedAns[currIdx] !== null){
            btn.disabled=true;
            if(element === current.answer){
                btn.style.borderColor="rgb(39, 252, 6)";
                btn.style.borderWidth="3px";
            }
            if(element === selectedAns[currIdx] && element !== current.answer){
                btn.style.borderWidth="3px";
                btn.style.borderColor="red";
            }
        }
        
        btn.addEventListener("click",()=>{
            
            if(selectedAns[currIdx] !== null){
                return;
            }
            selectedAns[currIdx]=element;
            
            count++;
            console.log(count);

            const allBtn=document.querySelectorAll(".optionBtn");
            allBtn.forEach(btns => {
                btns.disabled=true;
                if(btns.innerText === current.answer){
                    btns.style.borderColor="rgb(39, 252, 6)";
                    btns.style.borderWidth="3px";
                }
                if(btns.innerText === element && element !== current.answer){
                    btns.style.borderWidth="3px";
                    btns.style.borderColor="red";
                }
            });
            
        });
        
        option.appendChild(btn);

    });
}

// Basic Mode
basic.addEventListener("click",()=>{
    currentQuiz=basicQues;
    selectedAns=new Array(currentQuiz.length).fill(null);
    thirdBox.style.display="none";
    fourthBox.style.display="block";
    count=0;
    currIdx=0;
    loadQuestion();
});

// Intermediate Mode
medium.addEventListener("click",()=>{
    currentQuiz=mediumQues;
    selectedAns=new Array(currentQuiz.length).fill(null);
    thirdBox.style.display="none";
    fourthBox.style.display="block";
    count=0;
    currIdx=0;
    loadQuestion();
});

// Advance Mode
advance.addEventListener("click",()=>{
    currentQuiz=advanceQues;
    selectedAns=new Array(currentQuiz.length).fill(null);
    thirdBox.style.display="none";
    fourthBox.style.display="block";
    count=0;
    currIdx=0;
    loadQuestion();
});

const submitBtn=document.createElement("button");
submitBtn.innerText="Submit response";
submitBtn.style.width="150px";
submitBtn.className="btn";

const checkScore=document.createElement("button");
checkScore.innerText="Check Score";

// check Score
scoreBox.style.display="none";

checkScore.addEventListener("click",()=>{

    scoreBox.innerHTML="";

    submit.style.display="none";
    scoreBox.style.display="block";
    scoreBox.className="checkScore";

    let score=0;
    for(let i=0;i<currentQuiz.length;i++){
        if(selectedAns[i] === currentQuiz[i].answer){
            score++;
        }
    }

    const firstHeading=document.createElement("h5");
    firstHeading.innerText="ThankYou For Using My Application 🥰\n";
    const scoreHeading=document.createElement("h2");
    scoreHeading.innerText="Your Score 👇\n\n";
    const nextHeading=document.createElement("h4");
    nextHeading.innerText=`Correct answers ✅ : ${score}\n`;
    const nextHeading2=document.createElement("h4");
    nextHeading2.innerText=`Wrong answers ❎ : ${currentQuiz.length - score}\n\n`;
    const lastHeading=document.createElement("h3");
    lastHeading.innerText=`Final Score : ${score} / ${currentQuiz.length} \n\n`;
    const lastSecHeading=document.createElement("h5");
    lastSecHeading.innerText="Do you want to Play Again 👇\n";

    scoreBox.appendChild(firstHeading);
    scoreBox.appendChild(scoreHeading);
    scoreBox.appendChild(nextHeading);
    scoreBox.appendChild(nextHeading2);
    scoreBox.appendChild(lastHeading);
    scoreBox.appendChild(lastSecHeading);
    scoreBox.appendChild(playAgainBtn);

});

const playAgainBtn=document.createElement("button");
playAgainBtn.innerText="Play Again";
// Play Again
playAgainBtn.addEventListener("click",()=>{

    count = 0;
    currIdx = 0;
    selectedAns = [];

    scoreBox.innerHTML="";

    thirdBox.style.display="block";
    scoreBox.style.display="none";
    fourthBox.style.display = "none";
    submit.style.display = "none";

});

const OKbtn=document.createElement("button");
OKbtn.innerText="OK";

OKbtn.addEventListener("click",()=>{
    fourthBox.style.display="block";
    submit.style.display="none";
});

submitBtn.addEventListener("click",()=>{
    fourthBox.style.display="none";
    submit.style.display="block";
    if(count !== currentQuiz.length){
        submit.innerText=`Total answer : ${count} / ${currentQuiz.length} \n Answer All questions First \n`;
        submit.appendChild(OKbtn);
    }
    else{
        submit.innerText=`Your response has been recorded !`;
        submit.appendChild(checkScore);
    }
});

nextQuesBtn.addEventListener("click",()=>{
    
    if(currIdx<currentQuiz.length-1){
        currIdx++;
        loadQuestion();

    }

    if(currIdx === currentQuiz.length-1){    
        nextQuesBtn.replaceWith(submitBtn);
    }
        
});
prevQuesBtn.addEventListener("click",()=>{

    submitBtn.replaceWith(nextQuesBtn);

    if(currIdx>0){
        currIdx--;
        loadQuestion();
    }
});