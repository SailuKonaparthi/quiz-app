export const topics = [
  {
    id: "python",
    title: "Python Basics",
    description: "Test your Python fundamentals",
    icon: "🐍",
    color: "pink",
    duration: 60,
    questions: [
      {
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "fun", "define"],
        answer: "def"
      },
      {
        question: "Which data type is used to store True or False?",
        options: ["int", "str", "bool", "float"],
        answer: "bool"
      },
      {
        question: "What is the output of print(2 ** 3)?",
        options: ["6", "8", "9", "5"],
        answer: "8"
      },
      {
        question: "Which symbol is used for comments in Python?",
        options: ["//", "/*", "#", "<!--"],
        answer: "#"
      },
      {
        question: "Which collection stores key-value pairs?",
        options: ["List", "Tuple", "Set", "Dictionary"],
        answer: "Dictionary"
      }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "HTML, CSS, JavaScript and React",
    icon: "💻",
    color: "purple",
    duration: 60,
    questions: [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Text Machine Language",
          "Hyperlinks Text Management Language",
          "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
      },
      {
        question: "Which CSS property changes text color?",
        options: ["font-style", "color", "background", "text-size"],
        answer: "color"
      },
      {
        question: "Which keyword declares a block-scoped variable in JavaScript?",
        options: ["var", "let", "define", "dim"],
        answer: "let"
      },
      {
        question: "React is mainly used to build what?",
        options: ["Databases", "User interfaces", "Operating systems", "Servers"],
        answer: "User interfaces"
      },
      {
        question: "Which hook is used to manage state in React?",
        options: ["useEffect", "useState", "useRoute", "usePage"],
        answer: "useState"
      }
    ]
  },
  {
    id: "aptitude",
    title: "Aptitude",
    description: "Challenge your logical thinking",
    icon: "🧠",
    color: "blue",
    duration: 60,
    questions: [
      {
        question: "What is 25% of 200?",
        options: ["25", "40", "50", "75"],
        answer: "50"
      },
      {
        question: "Find the next number: 2, 4, 8, 16, __",
        options: ["20", "24", "30", "32"],
        answer: "32"
      },
      {
        question: "A train travels 60 km in 1 hour. What is its speed?",
        options: ["30 km/h", "40 km/h", "60 km/h", "90 km/h"],
        answer: "60 km/h"
      },
      {
        question: "What is the average of 10, 20 and 30?",
        options: ["15", "20", "25", "30"],
        answer: "20"
      },
      {
        question: "If 5 pens cost ₹50, what is the cost of 1 pen?",
        options: ["₹5", "₹10", "₹15", "₹20"],
        answer: "₹10"
      }
    ]
  },
  {
    id: "softskills",
    title: "Soft Skills",
    description: "Communication and workplace skills",
    icon: "🤝",
    color: "orange",
    duration: 60,
    questions: [
      {
        question: "Which is the most important part of active listening?",
        options: [
          "Interrupting",
          "Paying attention",
          "Changing the topic",
          "Looking away"
        ],
        answer: "Paying attention"
      },
      {
        question: "What is constructive feedback intended to do?",
        options: [
          "Discourage people",
          "Blame others",
          "Help improve performance",
          "Create conflict"
        ],
        answer: "Help improve performance"
      },
      {
        question: "Which is an example of good teamwork?",
        options: [
          "Ignoring others",
          "Sharing responsibilities",
          "Taking all credit",
          "Avoiding communication"
        ],
        answer: "Sharing responsibilities"
      },
      {
        question: "What should you do during a disagreement?",
        options: [
          "Stay calm and listen",
          "Shout loudly",
          "Ignore everyone",
          "Leave immediately"
        ],
        answer: "Stay calm and listen"
      },
      {
        question: "Which skill helps manage deadlines?",
        options: [
          "Time management",
          "Guessing",
          "Multitasking without planning",
          "Procrastination"
        ],
        answer: "Time management"
      }
    ]
  }
];
