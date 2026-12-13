export const quizzes = [
  { id: 1, title: "Python Basics", desc: "10 Questions • 10 Mins", icon: "🐍" },
  { id: 2, title: "Frontend - HTML, CSS, JS, React", desc: "10 Questions • 10 Mins", icon: "🌐" },
];

export const questions = {
  1: [
    { q: "What is Python?", options: ["A snake only", "A programming language", "A web browser", "A game"], answer: 1 },
    { q: "Which symbol is used for comments in Python?", options: ["//", "/* */", "#", "<!-- -->"], answer: 2 },
    { q: "How to print Hello in Python?", options: ["echo Hello", "print('Hello')", "console.log('Hello')", "printf('Hello')"], answer: 1 },
    { q: "Which is correct to create a variable in Python?", options: ["int x = 5", "x = 5", "var x = 5", "let x = 5"], answer: 1 },
    { q: "What is the output of print(2 + 3)?", options: ["23", "5", "2+3", "Error"], answer: 1 },
    { q: "Which data type stores True / False?", options: ["int", "str", "bool", "float"], answer: 2 },
    { q: "Which keyword is used to define a function in Python?", options: ["function", "def", "func", "define"], answer: 1 },
    { q: "What does len('Python') return?", options: ["5", "6", "7", "Error"], answer: 1 },
    { q: "Which loop runs while condition is True?", options: ["for loop", "while loop", "do loop", "if loop"], answer: 1 },
    { q: "What is the file extension of Python?", options: [".java", ".py", ".html", ".c"], answer: 1 },
  ],
  2: [
    { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tabular Markup Language", "Home Tool Markup Language"], answer: 0 },
    { q: "Which tag is used for largest heading in HTML?", options: ["<h6>", "<head>", "<h1>", "<heading>"], answer: 2 },
    { q: "Which language is used to style a webpage?", options: ["HTML", "CSS", "Python", "SQL"], answer: 1 },
    { q: "Which CSS property changes text color?", options: ["font-size", "background", "color", "text-style"], answer: 2 },
    { q: "Which tag is used to create a link in HTML?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
    { q: "What does JS stand for?", options: ["Java Style", "JavaScript", "Just Script", "Java System"], answer: 1 },
    { q: "How to write Hello in console in JavaScript?", options: ["print('Hello')", "console.log('Hello')", "echo Hello", "printf('Hello')"], answer: 1 },
    { q: "In React, what is JSX?", options: ["JavaScript XML - HTML inside JS", "Java Syntax Extension", "JSON XML", "JavaScript Xerox"], answer: 0 },
    { q: "Which hook is used for state in React?", options: ["useEffect", "useState", "useRef", "useContext"], answer: 1 },
    { q: "Which command creates a new React Vite app?", options: ["npx create-react-app", "npm create vite@latest", "npm install react", "npm start react"], answer: 1 },
  ]
};