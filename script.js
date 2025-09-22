// Quiz Data
const quizData = [
    {
      question: "Who is the shawty?",
      options: ["Niko", "Roxy"],
      correct: "Roxy",
      correctFeedback: "Yesss 💕 Roxy is the shawty!",
      correctMeme: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMHVpdWh3Z25sZW1oemRxY2txbGFicDB2cjZrZHhsYmRzZzhhaG5maiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26tknCqiJrBQG6bxC/giphy.gif",
      wrongFeedback: "???",
      wrongMeme: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzluYjRuaW1hcnJ1dmZmbW9ucnB5dnBhMHQxeXRsamdmd3hqeGR5aSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/2XskdWuNUyqElkKe4bm/giphy.gif"
    },
    {
      question: "Red pill or Blue pill?",
      options: ["Red pill", "Blue pill"],
      correct: "Blue pill",
      correctFeedback: "🎉 EXACTLY!",
      correctMeme: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjJhc2ZtN2piYjUweWZnbjl1bnp3MG9wcDF4emh2aGpxdXI2a3dlNyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/IH7wWygcOWZXhc23Ds/giphy.gif",
      wrongFeedback: "And leave me alone in the matrix?",
      wrongMeme: "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTlsYTUxM2owcDd5Nm91eW1uOWowdmhxZmk5eGFhMmhkeGtxaGU5MSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/SqmkZ5IdwzTP2/giphy.gif"
    },
    {
        question: "Bruno or Niko",
        options: ["Bruno", "Niko"],
        correct: "Niko",
        correctFeedback: "🎉 HELL YEAH!",
        correctMeme: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZHU1aTFqNDV1NDN4bTVnbDhuc3o2eHJucnAxMGVvZnFpejNyazB5aiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/tHIRLHtNwxpjIFqPdV/giphy.gif",
        wrongFeedback: "I mean he is cute but???",
        wrongMeme: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzluYjRuaW1hcnJ1dmZmbW9ucnB5dnBhMHQxeXRsamdmd3hqeGR5aSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Z5xk7fGO5FjjTElnpT/giphy.gif"
      },
      {
        question: "Living in a house or a travel van",
        options: ["House", "Travel van"],
        correct: "Travel van",
        correctFeedback: "🎉 You my type of girl!",
        correctMeme: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaXdtaHVrcGZkd2czbjl1MXU3MHB6cG16bmh0emU3NzkybjJhemdqNiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gjgWQA5QBuBmUZahOP/giphy.gif",
        wrongFeedback: "OKAY...",
        wrongMeme: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcGFiOXQwejJhODhzMmlpbDdvOGh5czJ0bzViMmIxdGU0c2Fwem02eiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/HTjuQryixrSZB1uA3Z/giphy.gif"
      },
      {
        question: "Clingy love",
        options: ["Absolutely Yes", "No"],
        correct: "Absolutely Yes",
        correctFeedback: "lets go!!!!",
        correctMeme: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3aXFiN2g1b2hyOW5iNjR5ZG42Mjc5ajhoa2czMmg5dmFxanByYThwMSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/l3vQZX02NdzuWKnsI/giphy.gif",
        wrongFeedback: "2 yrs for this...",
        wrongMeme: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NW01Y2Fkd3ppenZuaWM3bWUyNHJzeWd0YXlqd252emhybnV4NHdsOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MuztdWJQ4PR7i/giphy.gif"
      }
  ];
  
  let currentQuestion = 0;
  
  // DOM references
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const feedbackEl = document.getElementById("feedback");
  const feedbackText = document.getElementById("feedback-text");
  const memeEl = document.getElementById("meme");
  
  // Load question
  function loadQuestion() {
    let q = quizData[currentQuestion];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";
    feedbackEl.style.display = "none";
  
    q.options.forEach(option => {
      let btn = document.createElement("button");
      btn.innerText = option;
      btn.onclick = () => checkAnswer(option);
      optionsEl.appendChild(btn);
    });
  }
  
  // Check answer
  function checkAnswer(selected) {
    let q = quizData[currentQuestion];
    feedbackEl.style.display = "block";
  
    if (selected === q.correct) {
      feedbackText.innerText = q.correctFeedback;
      memeEl.src = q.correctMeme;
      document.body.style.background = "linear-gradient(to right, #00f260, #0575e6)";
      new Audio("https://www.myinstants.com/media/sounds/m_1.mp3").play();
  
      // Move to next question after 2s
      setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
          loadQuestion();
        } else {
          showFinalScreen();
        }
      }, 2000);
  
    } else {
      feedbackText.innerText = q.wrongFeedback;
      memeEl.src = q.wrongMeme;
      document.body.style.background = "linear-gradient(to right, #ff416c, #ff4b2b)";
      new Audio("https://www.myinstants.com/media/sounds/youre-not-really-fine.mp3").play();
      shakeScreen();
      // Stay on same question until correct answer
    }
  }
  
  // Screen shake effect
  function shakeScreen() {
    document.body.style.animation = "shake 0.5s";
    setTimeout(() => { document.body.style.animation = ""; }, 500);
  }
  
  // Show final screen
  function showFinalScreen() {
    questionEl.innerText = "🎉 Lets get back to signal now! 🎉";
    optionsEl.innerHTML = "";
    feedbackEl.style.display = "block";
    feedbackText.innerText = "Hope you had fun! 💖";
    memeEl.src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTk2M3V2aGZ6eDNlb2YxcG9yOGhzY3VyMnFoeGd5cWp4N2pjeGoyNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/YPUA7s6l6vZ7eMI7L3/giphy.gif"; // celebration meme
  }
  
  // Start quiz
  loadQuestion();
  