//DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');

// FUNCIONS AUXILIARS
function randomQuestion(max) {
  return Math.floor(Math.random() * max);
}

// QUIZ QUESTIONS (aquí hi van les 100 preguntes)
const quizQuestions = [
  // 🌍 GEOGRAFIA
      {
    question: "On és el llac Atitlán",
    answers: ["Perú", "Nicaragua", "Guatemala", "Costa Rica"],
    correct: 3
  },
  {
    question: "Quin és l'únic país del mon amb territori a l'Àrtic, Tròpic i zona temperada alhora?",
    answers: ["Canadà", "Estats Units", "Rússia", "Xina"],
    correct: 2
  },
  {
    question: "¿Cuál es el país con más habitantes del mundo?",
    answers: ["India", "China", "Estados Unidos", "Indonesia"],
    correct: 1
  },
  {
    question: "What is the capital of Canada?",
    answers: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
    correct: 2
  },
  {
    question: "En quin continent es troba la península del Sinaí?",
    answers: ["Àfrica", "Àsia", "Europa", "Amèrica"],
    correct: 2
  },
  {
    question: "¿Cuál es el país más pequeño del mundo?",
    answers: ["Andorra", "Mónaco", "Ciudad del Vaticano", "San Marino"],
    correct: 3
  },
  {
    question: "Which sea is on the south coast of the United States?",
    answers: ["Panama Canal", "Gulf of Mexico", "West Indian Ocean", "South American Sea"],
    correct: 2
  },
  {
    question: "Quin riu passa per París?",
    answers: ["Garonne", "Rhona", "Seine", "Sègre"],
    correct: 3
  },
  {
    question: "Entre quins tres països es troba el llac Victòria?",
    answers: [
      "Tanzània, Uganda i Kenya",
      "Sud-àfrica, Zimbàbue i Zàmbia",
      "Etiòpia, Sudan i Eritrea",
      "República Democràtica del Congo, Rwanda i Burundi"
    ],
    correct: 1
  },
  {
    question: "Quina és la capital d’Austràlia?",
    answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correct: 3
  },
  {
    question: "What is the largest desert in the world?",
    answers: ["Sahara", "Gobi", "Antarctica", "Kalahari"],
    correct: 3
  },
  {
    question: "¿En qué país está el río Amazonas?",
    answers: ["Perú", "Brasil", "Venezuela", "Colombia"],
    correct: 2
  },
  {
    question: "Quina és la frontera on es troba el punt més alt de la Terra?",
    answers: ["Xina-Nepal", "Xile-Argentina", "Nepal-Pakistan", "Índia-Xina"],
    correct: 1
  },
  {
    question: "Which country has the most islands?",
    answers: ["Norway", "Indonesia", "Sweden", "Philippines"],
    correct: 3
  },
  {
    question: "¿En qué océano se encuentra la isla Tristan da Cunha. El punto más remoto habitado del mundo?",
    answers: ["Índico", "Pacífico", "Atlántico", "Ártico"],
    correct: 3
  },
  {
    question: "Quin accident geogràfic separa Europa i Àsia a la ciutat d'Istanbul?",
    answers: ["Golf de Turquia", "Serralada del Càucas", "Estret del Bòsfor", "Mar Caspi"],
    correct: 3
  },

  // 🕰️ HISTÒRIA
  {
  question: "Who climbed Mount Everest first?",
  answers: ["George Mallory and Andrew Irvine", "Reinhold Messner and Peter Habeler", "Tenzing Norgay and Edmund Hillary", "Sir Ernest Shackleton and Frank Wild"],
  correct: 3
  },
  {
    question: "¿En qué año llegó el hombre a la Luna?",
    answers: ["1966", "1967", "1968", "1969"],
    correct: 4
  },
  {
    question: "Quan va començar la Guerra Civil espanyola?",
    answers: ["1936", "1939", "1941", "1945"],
    correct: 1
  },
  {
    question: "When did World War II end?",
    answers: ["1943", "1944", "1945", "1946"],
    correct: 3
  },
  {
    question: "¿Qui és el màxim golejador de la història de la selecció d'Uruguai de futbol masculí?",
    answers: ["Diego Forlán", "Edinson Cavani", "Santiago Palacios", "Luis Suárez"],
    correct: 4
  },
  {
    question: "Quina civilització antiga va començar a utilitzar l'escriptura?",
    answers: ["Olmeca", "Egípcia", "Sumèria", "Xinesa"],
    correct: 3
  },
  {
    question: "Who was Cleopatra's partner?",
    answers: ["Julius Caesar", "Mark Antony", "Augustus", "Alexander the Great"],
    correct: 2
  },
  {
    question: "¿Qué muro se derribó en 1989?",
    answers: ["Muralla China", "Muro de Berlín", "Muro de Adriano", "Muro de Trump"],
    correct: 2
  },
  {
    question: "A quin país es va començar la Revolució Industrial?",
    answers: ["França", "Estats Units", "Anglaterra", "Alemanya"],
    correct: 3
  },
  {
    question: "Who was the first man in space?",
    answers: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Alan Shepard"],
    correct: 3
  },
  {
    question: "¿A quina illa va néixer Napoleó Bonaparte?",
    answers: ["Sardenya", "Menorca", "Còrsega", "Santa-Helena"],
    correct: 3
  },
  {
    question: "Quines ciutats van ser destruïdes pel volcà Vesuvi?",
    answers: ["Pompeia i Herculà", "Pompeia i Nàpols", "Pompeia, Nàpols i Salerno", "Cartago, Salerno i Herculà"],
    correct: 1
  },
  {
    question: "Who invented the telephone?",
    answers: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Marconi"],
    correct: 2
  },
  {
    question: "Who invented altern current (AC)?",
    answers: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Marconi"],
    correct: 3
  },
  {
    question: "¿En qué año fue la revolución rusa?",
    answers: ["1906", "1921", "1917", "1919"],
    correct: 3
  },
  {
    question: "Quin imperi va ser l'últim a caure en el temps?",
    answers: ["Grec", "Bizantí", "Romà d'Occident", "Persa"],
    correct: 2
  },
  {
    question: "Who discovered penicillin?",
    answers: ["Louis Pasteur", "Marie Curie", "Alexander Fleming", "Isaac Newton"],
    correct: 3
  },
  {
    question: "¿Quién fue el primer emperador romano?",
    answers: ["Julio César", "Augusto", "Nerón", "Tiberio"],
    correct: 2
  },
  {
    question: "Quin any va intentar arribar a la Lluna Carrero Blanco?",
    answers: ["1973", "1974", "1975", "1976"],
    correct: 1
  },
  {
    question: "Who wrote the Declaration of Independence of the USA?",
    answers: ["Benjamin Franklin", "George Washington", "Thomas Jefferson", "John Adams"],
    correct: 3
  },

  // 🤯 DADES CURIOSES
  {
    question: "¿Qué país tiene territorio en más continentes?",
    answers: ["EE.UU.", "Turquía", "Inglaterra", "Francia"],
    correct: 4
  },
  {
    question: "Quin és el metall més valuós del món?",
    answers: ["Or", "Platí", "Rodi", "Diamant"],
    correct: 3
  },
  {
    question: "What is the only mammal capable of true flight?",
    answers: ["Owl", "Flying squirrel", "Bat", "Butterfly"],
    correct: 3
  },
  {
    question: "¿Cuál es el animal más grande del planeta?",
    answers: ["Elefante africano", "Ballena azul", "Orca", "Tiburón blanco"],
    correct: 2
  },
  {
    question: "Quin país té més volcans actius?",
    answers: ["Islàndia", "Indonèsia", "Japó", "Xile"],
    correct: 2
  },
  {
    question: "Which planet has the most moons?",
    answers: ["Earth", "Jupiter", "Mars", "Saturn"],
    correct: 4
  },
  {
    question: "¿Cuál es el lago más profundo del mundo?",
    answers: ["Titicaca", "Baikal", "Victoria", "Michigan"],
    correct: 2
  },
  {
    question: "Quin és el menjar més consumit del món?",
    answers: ["Pa", "Arròs", "Blat de moro", "Patata"],
    correct: 2
  },
  {
    question: "What is the rarest blood type?",
    answers: ["O-", "A+", "AB-", "B+"],
    correct: 3
  },
  {
    question: "¿En qué país se inventó el papel?",
    answers: ["Grecia", "Egipto", "China", "India"],
    correct: 3
  },
  {
    question: "Quina és la ciutat més poblada del món?",
    answers: ["Nova York", "Tòquio", "Xangai", "Delhi"],
    correct: 2
  },
  {
    question: "What is the largest island in the world?",
    answers: ["Australia", "Greenland", "Antarctica", "Africa"],
    correct: 2
  },
  {
    question: "¿Qué instrumento mide los terremotos?",
    answers: ["Barómetro", "Termómetro", "Sismógrafo", "Anemómetro"],
    correct: 3
  },
  {
    question: "Quin animal pon ous però és mamífer?",
    answers: ["Ornitorrinc", "Dofí", "Cangur", "Rat-penat"],
    correct: 1
  },
  {
    question: "Who invented the World Wide Web?",
    answers: ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Mark Zuckerberg"],
    correct: 3
  },
  // 🌍 GEOGRAFIA AVANÇADA
  {
    question: "What is the capital of Kazakhstan?",
    answers: ["Astana", "Almaty", "Tashkent", "Bishkek"],
    correct: 1
  },
  {
    question: "¿Cuál es el país más alto del mundo por altitud media?",
    answers: ["Nepal", "Bután", "Bolivia", "Suiza"],
    correct: 3
  },
  {
    question: "Quin país té més fronteres terrestres amb altres països?",
    answers: ["Rússia", "Xina", "Alemanya", "Brasil"],
    correct: 2
  },
  {
    question: "Which African country has the most population?",
    answers: ["Egypt", "Ethiopia", "Nigeria", "South Africa"],
    correct: 3
  },
  {
    question: "Which African country is entirely bordered by just one country?",
    answers: ["Eswatini", "Swaziland", "Togo", "Burundi"],
    correct: 1
  },
  {
    question: "¿En qué continente se encuentra el monte Elbrus?",
    answers: ["Asia", "Europa", "África", "América del Norte"],
    correct: 2
  },
  {
    question: "Quin és el riu més llarg d'Àfrica?",
    answers: ["Níger", "Nil", "Congo", "Zambezi"],
    correct: 2
  },
  {
    question: "Which country has a city called Timbuktu?",
    answers: ["Mali", "Niger", "Chad", "Sudan"],
    correct: 1
  },
  {
    question: "¿Cuál es la capital de Nueva Zelanda?",
    answers: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
    correct: 2
  },
  {
    question: "En quin país es troba la Patagònia?",
    answers: ["Xile", "Argentina", "Perú", "Uruguai"],
    correct: 2
  },
  {
    question: "What sea lies between Europe and Asia?",
    answers: ["Black Sea", "Baltic Sea", "Caspian Sea", "Adriatic Sea"],
    correct: 3
  },
  {
    question: "¿Cuál es el país con más husos horarios?",
    answers: ["Estados Unidos", "Rusia", "Francia", "Australia"],
    correct: 3
  },
  {
    question: "Quin país és conegut com 'la Terra del Foc i del Gel'?",
    answers: ["Noruega", "Islàndia", "Groenlàndia", "Finlàndia"],
    correct: 2
  },
  {
    question: "Which is the only country with no rivers?",
    answers: ["Saudi Arabia", "Malta", "Monaco", "Qatar"],
    correct: 1
  },
  {
    question: "¿Qué lago se encuentra entre Perú y Bolivia?",
    answers: ["Titicaca", "Poopó", "Maracaibo", "Atitlán"],
    correct: 1
  },
  {
    question: "Quina és la capital de Mongòlia?",
    answers: ["Astana", "Tashkent", "Ulan Bator", "Bixkek"],
    correct: 3
  },

  // 🕰️ HISTÒRIA AVANÇADA
  {
    question: "Who painted the Sistine Chapel ceiling?",
    answers: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"],
    correct: 3
  },
  {
    question: "¿En qué año comenzó la Primera Guerra Mundial?",
    answers: ["1912", "1914", "1916", "1918"],
    correct: 2
  },
  {
    question: "Quin faraó va ordenar construir la gran piràmide de Gizeh?",
    answers: ["Tutankamon", "Keops", "Ramsès II", "Kefren"],
    correct: 2
  },
  {
    question: "Who was the British Prime Minister during World War II?",
    answers: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Margaret Thatcher"],
    correct: 2
  },
  {
    question: "¿En qué año se fundó la ONU?",
    answers: ["1944", "1945", "1947", "1950"],
    correct: 2
  },
  {
    question: "Quin rei espanyol va abdicar el 2014?",
    answers: ["Felip V", "Joan Carles I", "Felip VI", "Alfons XIII"],
    correct: 2
  },
  {
    question: "Who was the first woman to win a Nobel Prize?",
    answers: ["Marie Curie", "Rosalind Franklin", "Ada Lovelace", "Mother Teresa"],
    correct: 1
  },
  {
    question: "¿Qué país fue el primero en conceder el voto a las mujeres?",
    answers: ["Suecia", "Nueva Zelanda", "Finlandia", "Canadá"],
    correct: 2
  },
  {
    question: "Quina civilització no tenia el concepte lineal del temps?",
    answers: ["Egipcis", "Maies", "Grecs", "Babilonis"],
    correct: 2
  },
  {
    question: "When did the Western Roman Empire fall?",
    answers: ["410 AD", "476 AD", "1453 AD", "632 AD"],
    correct: 2
  },
  {
    question: "¿Quién fue el primer presidente democrático de Sudáfrica?",
    answers: ["Jacob Zuma", "Desmond Tutu", "Nelson Mandela", "Thabo Mbeki"],
    correct: 3
  },
  {
    question: "A quin país es va inventar la pólvora?",
    answers: ["Xina", "Japó", "Índia", "Corea"],
    correct: 1
  },
  {
    question: "Who was the emperor of Mongolia at its peak extension?",
    answers: ["Genghis Khan", "Mong Holian", "Han Gaozu", "Sun Tzu"],
    correct: 1
  },
  {
    question: "¿Qué guerra terminó con el Tratado de Versalles?",
    answers: ["Primera Guerra Mundial", "Segunda Guerra Mundial", "Guerra de los Cien Años", "Guerra Civil Española"],
    correct: 1
  },
  {
    question: "Quina ciutat antiga va ser coneguda com 'Constantinoble'?",
    answers: ["Atenes", "Roma", "Istanbul", "Antioquia"],
    correct: 3
  },

  // 🤯 CURIOSITATS DIFÍCILS
  {
    question: "What is the hardest natural substance on Earth?",
    answers: ["Steel", "Quartz", "Diamond", "Tungsten"],
    correct: 3
  },
  {
    question: "¿Cuál es el elemento químico más abundante en el universo?",
    answers: ["Helio", "Oxígeno", "Hidrógeno", "Carbono"],
    correct: 3
  },
    {
    question: "Quin és el mamífer més petit del món?",
    answers: ["Ratpenat de Kitti", "Musaranya pigmea", "Ratolí comú", "Topinyol europeu"],
    correct: 1
  },
  {
    question: "What is the most spoken native language in the world?",
    answers: ["English", "Mandarin Chinese", "Hindi", "Spanish"],
    correct: 2
  },
  {
    question: "¿Cuál es el metal más ligero?",
    answers: ["Aluminio", "Litio", "Magnesio", "Sodio"],
    correct: 2
  },
  {
    question: "Quina part del cos humà no deixa de créixer mai?",
    answers: ["Nas i orelles", "Ulls", "Cervell", "Mans"],
    correct: 1
  },
  {
    question: "Which animal has the largest brain relative to its body?",
    answers: ["Dolphin", "Ant", "Human", "Shrew"],
    correct: 4
  },
  {
    question: "¿Cuál es el país con más volcanes del mundo?",
    answers: ["Japón", "Indonesia", "Chile", "Estados Unidos"],
    correct: 2
  },
  {
    question: "Quina és la temperatura mínima possible de l’univers (zero absolut)?",
    answers: ["-50.32 °C", "-1002.96 °C", "-273.15 °C", "-459.13 °C"],
    correct: 3
  },
  {
    question: "What is the chemical symbol for mercury?",
    answers: ["Mr", "Hg", "Me", "Hy"],
    correct: 2
  },
  {
    question: "¿Qué país tiene más ganadores de premios Nobel?",
    answers: ["Francia", "Reino Unido", "Estados Unidos", "Alemania"],
    correct: 3
  },
  {
    question: "Quin és el país més recentment creat o independitzat del món?",
    answers: ["Kosovo", "Sudan del Sud", "Timor Oriental", "Eritrea"],
    correct: 2
  },
  {
    question: "Which planet ROTATES in the opposite direction to most others?",
    answers: ["Venus", "Pluto", "Neptune", "The Earth"],
    correct: 1
  },
  {
    question: "¿Cuál es el hueso más pequeño del cuerpo humano?",
    answers: ["Martillo", "Estribo", "Yunque", "Cóclea"],
    correct: 2
  },
  {
    question: "Quin científic va proposar la teoria de la relativitat?",
    answers: ["Isaac Newton", "Albert Einstein", "Galileu Galilei", "Stephen Hawking"],
    correct: 2
  }
];

// QUIZ STATE VARIABLES
let questionSelector = 0;
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
let doneQuestions = [];

totalQuestionsSpan.textContent = 10; // número de preguntes per partida
maxScoreSpan.textContent = totalQuestionsSpan.textContent;

// EVENT LISTENERS
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);

function startQuiz() {
  score = 0;
  doneQuestions = []; // Reiniciem la llista de preguntes fetes
  questionSelector = randomQuestion(quizQuestions.length);
  currentQuestionIndex = 0;
  scoreSpan.textContent = score;
  startScreen.className = "screen";
  quizScreen.className = "screen active";
  showQuestion();
}

function restartQuiz() {
  score = 0;
  currentQuestionIndex = 0;
  doneQuestions = [];
  scoreSpan.textContent = score;
  startScreen.className = "screen active";
  resultScreen.className = "screen";
  currentQuestionSpan.textContent = 0;
}

function showQuestion() {
  answersDisabled = false;

  // Triem una pregunta aleatòria que encara no s’hagi fet
  do {
    questionSelector = randomQuestion(quizQuestions.length);
  } while (doneQuestions.includes(questionSelector));

  doneQuestions.push(questionSelector);
  const currentQuestion = quizQuestions[questionSelector];

  // Barra de progrés
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  let progressValue = (
    ((currentQuestionIndex) / Number(totalQuestionsSpan.textContent)) * 100
  ).toFixed(1) + '%';
  progressBar.style.width = progressValue;
  progressBar.textContent = progressValue;

  // Escrivim la pregunta
  questionText.textContent = currentQuestion.question;

  // Generem botons
  answersContainer.innerHTML = "";
  let answerIndex = 1;
  currentQuestion.answers.forEach(answer => {
    let answerButton = document.createElement('button');
    answerButton.textContent = answer;
    answerButton.dataset.index = answerIndex;
    answerButton.className = 'answer-btn';
    answerButton.addEventListener('click', checkAnswer);
    answersContainer.appendChild(answerButton);
    answerIndex++;
  });
}

function checkAnswer(clicat) {
  if (answersDisabled) return;

  const selectedAnswerIndex = Number(clicat.target.dataset.index);
  const correctAnswerIndex = quizQuestions[questionSelector].correct;
  answersDisabled = true;

  if (selectedAnswerIndex === correctAnswerIndex) {
    clicat.target.classList.add("correct");
    score += 1;
  } else {
    clicat.target.classList.add("incorrect");
    const correctButton = document.querySelector(`[data-index="${correctAnswerIndex}"]`);
    if (correctButton) correctButton.classList.add("correct");
    score -= 1 / (quizQuestions[questionSelector].answers.length - 1);
  }

  scoreSpan.textContent = score.toFixed(2);
  createAdvanceButton();
}

function createAdvanceButton() {
  let advanceButton = document.createElement('button');
  advanceButton.classList.add("no-ans-btn");
  answersContainer.appendChild(advanceButton);
  advanceButton.textContent = "Continue";
  advanceButton.addEventListener('click', advanceQuestion);
}

function advanceQuestion() {
  if (currentQuestionIndex + 1 === Number(totalQuestionsSpan.textContent)) {
    showResultScreen();
  } else {
    currentQuestionIndex++;
    showQuestion();
  }
}

function showResultScreen() {
  finalScoreSpan.textContent = score.toFixed(2);
  const total = Number(maxScoreSpan.textContent);
  switch (true) {
    case (score >= total * 0.9):
      resultMessage.textContent = "Excel·lent! Més del 90% dels punts!";
      break;
    case (score >= total * 0.5):
      resultMessage.textContent = "Aprovat :)";
      break;
    case (score >= total * 0.3):
      resultMessage.textContent = "Has suspès... Tocaria tornar a primària!";
      break;
    default:
      resultMessage.textContent = "Uff... Crec que hauries d'anar a veure un metge...";
      break;
  }
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
}
