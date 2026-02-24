let questionBank = [

{q:"What does CPU stand for?",a:["Central Processing Unit","Computer Processing Unit","Control Process Unit","Central Program Unit"],correct:0},
{q:"Binary number system base?",a:["2","8","10","16"],correct:0},
{q:"HTML is used for?",a:["Web Structure","Database","Networking","AI"],correct:0},
{q:"CSS is used for?",a:["Styling","Programming","Storage","Security"],correct:0},
{q:"Which is an output device?",a:["Monitor","Keyboard","Mouse","Scanner"],correct:0},
{q:"RAM is?",a:["Temporary Memory","Permanent Memory","CPU","Hard Disk"],correct:0},
{q:"Stack follows?",a:["LIFO","FIFO","Random","Sorted"],correct:0},
{q:"Queue follows?",a:["FIFO","LIFO","Random","Sorted"],correct:0},
{q:"SQL is used for?",a:["Database Management","Game Design","AI","Networking"],correct:0},
{q:"Primary key is?",a:["Unique Identifier","Duplicate Field","Optional Field","Null Field"],correct:0},
{q:"OOP stands for?",a:["Object Oriented Programming","Open Output Programming","Object Order Program","Official Object Process"],correct:0},
{q:"Encapsulation means?",a:["Hiding Data","Deleting Data","Copying Data","Encrypting Data"],correct:0},
{q:"Inheritance allows?",a:["Code Reuse","Code Delete","Compile Code","Run Code"],correct:0},
{q:"Polymorphism means?",a:["Many Forms","Single Form","No Form","Binary Form"],correct:0},
{q:"Which protocol is secure?",a:["HTTPS","HTTP","FTP","SMTP"],correct:0},
{q:"Git is used for?",a:["Version Control","Database","Hardware","Security"],correct:0},
{q:"Algorithm is?",a:["Step-by-step Solution","Hardware","Database","Language"],correct:0},
{q:"Recursion is?",a:["Function calling itself","Loop","Database","Variable"],correct:0},
{q:"JSON is?",a:["Data Format","Programming Language","Hardware","OS"],correct:0},
{q:"Compiler does?",a:["Translate Code","Store Data","Secure Network","Display Output"],correct:0},
{q:"Firewall protects?",a:["Network","CPU","RAM","Monitor"],correct:0},
{q:"IP stands for?",a:["Internet Protocol","Internal Program","Input Protocol","Internet Process"],correct:0},
{q:"Machine Learning is subset of?",a:["Artificial Intelligence","Networking","Database","Hardware"],correct:0},
{q:"MVC stands for?",a:["Model View Controller","Machine Virtual Core","Main Version Control","Memory View Code"],correct:0},
{q:"Agile focuses on?",a:["Iterative Development","Rigid Planning","Hardware","Database"],correct:0},
{q:"Which is NoSQL DB?",a:["MongoDB","MySQL","Oracle","PostgreSQL"],correct:0},
{q:"Normalization removes?",a:["Redundancy","Security","Keys","Tables"],correct:0},
{q:"Array index starts at?",a:["0","1","-1","10"],correct:0},
{q:"Loop repeats until?",a:["Condition False","Forever","Once","Twice"],correct:0},
{q:"Boolean values?",a:["True/False","1/2","Yes/No Only","10/20"],correct:0},
{q:"Cloud storage example?",a:["Google Drive","CPU","RAM","GPU"],correct:0},
{q:"DevOps combines?",a:["Development & Operations","Design & Output","Device & OS","Database & Object"],correct:0},
{q:"API stands for?",a:["Application Programming Interface","Advanced Process Input","Applied Program Internet","Application Program Integration"],correct:0},
{q:"Which is frontend language?",a:["JavaScript","Python","C++","Java"],correct:0},
{q:"Which is backend language?",a:["Python","HTML","CSS","Photoshop"],correct:0},
{q:"Data mining is used for?",a:["Pattern discovery","Gaming","Hardware","Design"],correct:0},
{q:"What is UX?",a:["User Experience","Universal XML","User Extension","Unique X"],correct:0},
{q:"Encryption is for?",a:["Security","Speed","Design","Storage"],correct:0},
{q:"OSI model has how many layers?",a:["7","5","3","10"],correct:0},
{q:"LAN stands for?",a:["Local Area Network","Large Area Network","Long Area Node","Low Area Network"],correct:0},
{q:"WAN covers?",a:["Large Geographic Area","Small Office","Single Room","CPU"],correct:0},
{q:"AI chatbot uses?",a:["NLP","GPU only","Firewall","Database only"],correct:0},
{q:"SQL command to retrieve data?",a:["SELECT","DELETE","UPDATE","DROP"],correct:0},
{q:"Primary goal of testing?",a:["Find Bugs","Design UI","Compile Code","Deploy Server"],correct:0},
{q:"Capstone project means?",a:["Final Project","First Project","Mini Quiz","Assignment"],correct:0},
{q:"Software requirement phase?",a:["Analysis","Deployment","Maintenance","Testing"],correct:0},
{q:"IDE example?",a:["VS Code","CPU","RAM","Mouse"],correct:0},
{q:"Which is scripting language?",a:["JavaScript","C","Assembly","Binary"],correct:0},
{q:"Cybersecurity protects?",a:["Systems & Data","CPU Speed","Graphics","Monitor"],correct:0},
{q:"Database relationship types include?",a:["One-to-Many","Only One","Binary Only","None"],correct:0}

];

let selectedQuestions=[];
let currentQuestion=0;
let score=0;
let timer;
let timeLeft=30;

function startQuiz(){
    selectedQuestions=[...questionBank].sort(()=>Math.random()-0.5).slice(0,10);
    currentQuestion=0;
    score=0;
    document.getElementById("start-screen").classList.add("hide");
    document.getElementById("quiz-screen").classList.remove("hide");
    showQuestion();
}

function showQuestion(){
    resetTimer();
    let q=selectedQuestions[currentQuestion];

    document.getElementById("question-number").innerText=`Question ${currentQuestion+1}/10`;
    document.getElementById("question").innerText=q.q;
    document.getElementById("score-display").innerText="Score: "+score;

    let answersDiv=document.getElementById("answers");
    answersDiv.innerHTML="";

    q.a.forEach((ans,index)=>{
        let btn=document.createElement("button");
        btn.innerText=ans;
        btn.onclick=()=>selectAnswer(index);
        answersDiv.appendChild(btn);
    });

    startTimer();
}

function selectAnswer(index){
    if(index===selectedQuestions[currentQuestion].correct){
        score+=10;
    }
    nextQuestion();
}

function nextQuestion(){
    clearInterval(timer);
    currentQuestion++;
    if(currentQuestion<10){
        showQuestion();
    }else{
        endQuiz();
    }
}

function startTimer(){
    timeLeft=30;
    document.getElementById("timer").innerText=timeLeft+"s";
    timer=setInterval(()=>{
        timeLeft--;
        document.getElementById("timer").innerText=timeLeft+"s";
        if(timeLeft<=0) nextQuestion();
    },1000);
}

function resetTimer(){
    clearInterval(timer);
}

function endQuiz(){
    document.getElementById("quiz-screen").classList.add("hide");
    document.getElementById("result-screen").classList.remove("hide");
    document.getElementById("final-score").innerText="Final Score: "+score+" / 100";
}

function restartQuiz(){
    document.getElementById("result-screen").classList.add("hide");
    document.getElementById("start-screen").classList.remove("hide");
}