
let dataArray = [
    {
    name: "Ayan Hashmi",
    field: "Web Developer",
    review:
      "👋 Hey! I'm a full-stack developer 🌐 Frontend & Backend Developer 💻 HTML | CSS | JavaScript | React | Node.js 🛠️ Building sleek websites & powerful web apps",
    },
    {
    name: "Arham Aftab",
    field: "Computer Repaire",
    review:
      "💻 Computer Repair Technician 🛠️ Laptop aur desktop repair mein experience ⚙️ Hardware & software issues ka reliable solution ⚡ Fast service, quality work & customer satisfaction",
    },
    {
    name: "Mudassir Memon",
    field: "Web Developer",
    review:
      "Student at Saylani Mass I.T Training (S.M.I.T) 🚀 Front-end & Back-end Developer building fast, responsive, and modern web applications. 💻 Skilled in crafting clean UIs, powerful APIs, and smooth user experiences.",
    },
    {
    name: "Ahad Ashfaq",
    field: "Arts Designer",
    review:
      "🎨 Arts & Graphic Designer 🖌️ Creative designs with unique ideas 📐 Logos, posters aur digital artwork mein skill ✨ Passion se design, quality ke saath",
    },
    {
    name: "Farhad Khan",
    field: "Web Developer",
    review:
    "💻 Web Developer 🌐 Modern & responsive websites design karta hoon ⚙️ HTML, CSS, JavaScript mein strong grip 🚀 Clean code, fast performance & best user experience",
    }

];

let profilePic = document.getElementById("img");
let userName = document.getElementById("name");
let jobTitle = document.getElementById("field");
let jobDescription = document.getElementById("review");
let btnLeft = document.getElementById("btnLeft");
let btnRight = document.getElementById("btnRight");
let index = 0;


function showData() {
    userName.innerText = dataArray[index].name;
    jobTitle.innerText = dataArray[index].field;
    jobDescription.innerText = dataArray[index].review;
}

showData();
// console.log(showData);


function nextHandler() {
    if (index == dataArray.length) {
        index = 0;
    } else {
        showData();
        index++;
    }
}

function previousHandler() {
    if (index == 0) {
        index = dataArray.length - 1;
    } else {
        --index;
    }
    showData()
}

btnLeft.addEventListener("click", previousHandler);
btnRight.addEventListener("click", nextHandler);
