const quiz = [
    {question:"What is 2+2?", options:["1","2","3","4"], answer:"4"},
    {question:"Capital of India?", options:["Delhi","Mumbai","Chennai","Kolkata"], answer:"Delhi"},
    {question:"HTML stands for?", options:["Hyper Trainer","Hyper Text Markup Language","High Text","None"], answer:"Hyper Text Markup Language"},
    {question:"CSS used for?", options:["Logic","Design","Database","Server"], answer:"Design"},
    {question:"JS is?", options:["Language","Database","OS","Browser"], answer:"Language"},
    {question:"Python is?", options:["Snake","Language","Car","Game"], answer:"Language"},
    {question:"5*3=?", options:["15","10","20","25"], answer:"15"},
    {question:"Sun rises in?", options:["West","North","East","South"], answer:"East"},
    {question:"Which is OS?", options:["Windows","HTML","CSS","JS"], answer:"Windows"},
    {question:"RAM is?", options:["Memory","Storage","CPU","GPU"], answer:"Memory"},
    {question:"2^3=?", options:["6","8","4","10"], answer:"8"},
    {question:"Internet works on?", options:["HTTP","HTML","CSS","JS"], answer:"HTTP"},
    {question:"Keyboard is?", options:["Input","Output","Storage","CPU"], answer:"Input"},
    {question:"Monitor is?", options:["Input","Output","Storage","CPU"], answer:"Output"},
    {question:"AI means?", options:["Artificial Intelligence","Auto Input","Advanced Info","None"], answer:"Artificial Intelligence"}
];

let index = 0;
let score = 0;
let selected = "";

function loadQuestion() {
    selected = "";
    const q = quiz[index];
    document.getElementById("question").innerText = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.classList.add("option");

        btn.onclick = () => {
            selected = option;

            // remove color from all buttons
            document.querySelectorAll(".option").forEach(b => {
                b.classList.remove("selected");
            });

            // add color to clicked button
            btn.classList.add("selected");
        };

        optionsDiv.appendChild(btn);
    });
}

document.getElementById("next-btn").onclick = () => {
    if (selected === quiz[index].answer) {
        score++;
    }

    index++;

    if (index < quiz.length) {
        loadQuestion();
    } else {
        document.getElementById("question").innerText = "🎉 Quiz Completed!";
        document.getElementById("options").innerHTML = "";
        document.getElementById("next-btn").style.display = "none";
        document.getElementById("score").innerText = "Your Score: " + score + "/15";
    }
};

loadQuestion();