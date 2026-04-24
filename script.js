const questions = [
    { question: "Which of the following is a type of energy?", options: ["fossil fuels", "nuclear power", "traditional biomass", "all of the given"], answer: "all of the given" },
    { question: "In IPCC by UN, I stands for ___.", options: ["Industrial", "Internal", "International", "Intergovernmental"], answer: "Intergovernmental" },
    { question: "The extraction, transport and refinement of nuclear fuels results in ___.", options: ["improvement of land from mining", "pollution of air and water", "replenishment of biodiversity", "all of the given"], answer: "pollution of air and water" },
    { question: "The greatest contributor to air pollution in China is ___.", options: ["cooking and heating", "coal burning", "transport", "forest burning"], answer: "coal burning" },
    { question: "In the wake of tsunami and nuclear disaster following severe earthquake in 2011, a city in Japan set a target for ___ by 2022.", options: ["hundred net energy", "one net energy", "million net energy", "zero net energy"], answer: "zero net energy" },
    { question: "The term ‘energy democracy’ grew out of the ___ movement.", options: ["hunger justice", "hunger revolt", "climate revolt", "climate justice"], answer: "climate justice" },
    { question: "The Paris Agreement is a legally binding treaty on ___ adopted by 196 parties at COP 21 in 2015.", options: ["climate change", "education", "poverty", "none of the given"], answer: "climate change" },
    { question: "The Government of India launched the NAPCC in 2008 outlining ___ National Missions on climate change.", options: ["8", "2", "100", "78"], answer: "8" },
    { question: "Stubble burning usually takes place in the months of ___.", options: ["October-November", "May-June", "January-February", "July-August"], answer: "October-November" },
    { question: "Stubble burning is ___.", options: ["intentional", "natural", "healthy for air quality", "related to burning of paper"], answer: "intentional" },
    { question: "The Okayama Commitment is from ___.", options: ["Russia", "South Korea", "North Korea", "Japan"], answer: "Japan" },
    { question: "Which of the following is a policy support mechanism of Okayama Commitment?", options: ["Taking money", "Content development", "Exploitation of resources", "None of the given"], answer: "Content development" },
    { question: "Education is related to SDG 9 such that ___.", options: ["education helps in skills required to build resilient infrastructure", "education enhances skills to use natural resources more sustainably", "education is critical to lifting people out of poverty", "education helps reduce gender gaps"], answer: "education helps in skills required to build resilient infrastructure" },
    { question: "The frame model structures sustainability competencies into ___ goal dimensions.", options: ["8", "3", "11", "45"], answer: "3" },
    { question: "Sustainability issues must be looked at through a ___ approach.", options: ["isolated thinking", "independent thinking", "silos thinking", "systems thinking"], answer: "systems thinking" },
    { question: "Technology and Science can alone solve all our sustainability problems.", options: ["True", "False"], answer: "False" },
    { question: "GAP in the context of ESD stands for ___.", options: ["Global Action Programme", "Great Activity Plan", "Global Attention Programme", "Great Action Policy"], answer: "Global Action Programme" },
    { question: "___ competency is the ability to understand and evaluate multiple futures.", options: ["anticipatory", "normative", "strategic", "collaborative"], answer: "anticipatory" },
    { question: "The ability to question norms is ___ competency.", options: ["critical thinking", "normative", "anticipatory", "self-awareness"], answer: "critical thinking" },
    { question: "Action-oriented learning draws on Kolb’s concept of ___.", options: ["experiential learning", "experimental learning", "rote learning", "direct learning"], answer: "experiential learning" },
    { question: "Activities like fish bowl discussion help ___.", options: ["passive thinking", "critical and reflexive thinking", "rote-memory", "all of the given"], answer: "critical and reflexive thinking" },
    { question: "Which of the following is not a vision-building exercise?", options: ["scenario analysis", "classroom teaching", "science fiction thinking", "dystopian storytelling"], answer: "classroom teaching" },
    { question: "The ability to hold contradictory thoughts and feelings is an ___ competency.", options: ["intellectual", "interpersonal", "intrapersonal", "institutional"], answer: "intrapersonal" },
    { question: "___ intelligences is proposed by Howard Gardner.", options: ["multiple", "singular", "double", "triple"], answer: "multiple" },
    { question: "___ intelligence refers to using one’s body in skilled ways.", options: ["kinesthetic", "musical", "naturalist", "spatial"], answer: "kinesthetic" },
    { question: "The idea of big transformation implies that changes in individual action are intertwined with ___.", options: ["reorganization of self", "reorganization of societal structures", "ignorance of others", "none of the given"], answer: "reorganization of societal structures" },
    { question: "In ___ learning, learners start to question all the things they knew to make room for new insights and information.", options: ["transformative", "transactional", "trivial", "trans-disciplinary"], answer: "transformative" },
    { question: "Which of the following is a key principle of adult education?", options: ["need to know why", "guilt", "boredom", "none of the given"], answer: "need to know why" },
    { question: "___ Sustainable Development is a process through which people influence and share control over development initiatives, decisions and resources that affects them.", options: ["Internal", "Societal", "Participatory", "Transformational"], answer: "Participatory" },
    { question: "___ is the common regulatory body for higher education in India.", options: ["HECI", "WHO", "AIIMS", "None of the given"], answer: "HECI" },
    { question: "Sustainable leaders look at immediate, short-term gains.", options: ["True", "False"], answer: "False" },
    { question: "The need of the hour is to have leaders who ___.", options: ["focus only on business profit", "focus only on building technical solutions", "take a holistic approach", "none of the given"], answer: "take a holistic approach" },
    { question: "Which of the following is a part of the 3Ps of triple bottom line?", options: ["Profit", "Passion", "Party", "Pivot"], answer: "Profit" },
    { question: "Organizations need leaders who create value for ___.", options: ["internal stakeholders", "external stakeholders", "oneself", "all stakeholders"], answer: "all stakeholders" },
    { question: "The sustainability mindset involves ___.", options: ["transparency", "presencing", "integrity", "all of the given"], answer: "all of the given" },
    { question: "Finding ways to maintain one’s own and others’ energy is an unsustainable leadership practice.", options: ["True", "False"], answer: "False" },
    { question: "Systems thinking is often highlighted by the ability to ___.", options: ["zoom in", "zoom out", "zoom in and out", "none of the given"], answer: "zoom in and out" },
    { question: "Practicing consciousness awareness includes ___.", options: ["ignoring self with others", "forgetting about what has happened and moving on", "living in denial", "authentic interactions"], answer: "authentic interactions" },
    { question: "Leadership ____________ is the last challenge of leadership.", options: ["succession", "regression", "formation", "integration"], answer: "succession" },
    { question: "____________ leadership is also called missionary leadership.", options: ["participative", "servant", "radical", "inspirational"], answer: "radical" },
    { question: "There is one universal curriculum to become a sustainable leader.", options: ["True", "False"], answer: "False" },
    { question: "A sustainable leader has a ___ decision-making style.", options: ["forceful", "autocratic", "selfish", "consensual"], answer: "consensual" },
    { question: "A sustainable leader must have awareness of ___ contexts.", options: ["ecological", "economic", "political", "all of the given"], answer: "all of the given" },
    { question: "The ‘results’ component of sustainable leadership relates with the ___ dimension.", options: ["institutional", "social", "environmental", "economic"], answer: "economic" },
    { question: "___ India gives a theory U that consists of aspects like co-initiating, co-sensing and co-evolving.", options: ["HEAD", "SAID", "GEAD", "LEAD"], answer: "LEAD" },
    { question: "The ___ component in theory ‘U’ entails prototyping the new.", options: ["co-evolving", "co-initiating", "co-sensing", "co-creating"], answer: "co-creating" },
    { question: "Which of the following factor does not aid in becoming a global leader?", options: ["willingness to stay in one’s comfort zone", "undesirable circumstances like poverty", "confidence to embrace risk", "willingness to learn from failure"], answer: "willingness to stay in one’s comfort zone" },
    { question: "According to Maxwell, there are ___ levels of leadership.", options: ["15", "25", "50", "5"], answer: "5" },
    { question: "The ___ describes global leaders in its Global Leadership Fellowship program.", options: ["World Health Organization", "World Labor Organization", "World Economic Forum", "World Political Forum"], answer: "World Economic Forum" },
    { question: "SDG ___ is to make cities inclusive, safe, resilient, and sustainable.", options: ["2", "10", "11", "5"], answer: "11" },
    { question: "___ resources are those that exist in the absence of human intervention.", options: ["Artificial", "Natural", "Fake", "Real"], answer: "Natural" },
    { question: "The food sector accounts for around ___ percent of total greenhouse gas emissions.", options: ["3", "22", "100", "90"], answer: "22" },
    { question: "Which of the following is not a solution for natural resource depletion?", options: ["use less renewable energy", "promote sustainable fishing growth", "reduce food waste", "treat wastewater before discharging"], answer: "use less renewable energy" },
    { question: "UN Environment established the ___ for green fiscal policy.", options: ["Green Fiscal Policy Network", "Blue Fiscal Policy Network", "Green Fishery Policy Network", "Green Fiscal Policy Natural"], answer: "Green Fiscal Policy Network" },
    { question: "As responsible consumers, we should ask ourselves “___” before buying anything.", options: ["do I really need it?", "how long will I use it?", "can I borrow it from someone I know?", "all of the given"], answer: "all of the given" },
    { question: "A bulb thrown out after usage forms __.", options: ["wet waste", "valuable waste", "responsible waste", "e-waste"], answer: "e-waste" },
    { question: "SDG ___ seeks to promote international trade.", options: ["17", "2", "6", "11"], answer: "17" },
    { question: "According to Gandhiji, wealth should be used for ___.", options: ["the betterment of humanity", "personal indulgence", "conflicts", "politics"], answer: "the betterment of humanity" },
    { question: "The ___ is Gandhiji’s model for cottage industries.", options: ["Khadi Movement", "Salt March", "Cotton Movement", "Non-violent Protest"], answer: "Khadi Movement" },
    { question: "___ is the ability of a system to absorb disturbances and retain function.", options: ["resilience", "gratitude", "mindfulness", "sustainable consumption"], answer: "resilience" }
];

let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let timeRemaining = 60 * 60; // 60 minutes
let timerInterval;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');
const timerElement = document.getElementById('timer');

const scoreText = document.getElementById('score-text');
const scoreMessage = document.getElementById('score-message');
const scoreCircle = document.querySelector('.score-circle');
const reviewContainer = document.getElementById('review-container');

function initQuiz() {
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', resetQuiz);
}

function startQuiz() {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');

    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    timeRemaining = 60 * 60;

    startTimer();
    loadQuestion();
}

function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            finishQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    questionText.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

    // Update progress
    progressText.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    // Clear options
    optionsContainer.innerHTML = '';

    // Load options
    currentQuestion.options.forEach((option) => {
        const optionEl = document.createElement('div');
        optionEl.classList.add('option');
        optionEl.textContent = option;
        optionEl.dataset.value = option;

        optionEl.addEventListener('click', () => selectOption(optionEl));

        optionsContainer.appendChild(optionEl);
    });

    nextBtn.disabled = true;

    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'Finish Quiz';
    } else {
        nextBtn.textContent = 'Next Question';
    }
}

function selectOption(selectedElement) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));

    selectedElement.classList.add('selected');
    nextBtn.disabled = false;
}

function nextQuestion() {
    const selectedOption = document.querySelector('.option.selected');
    if (!selectedOption) return;

    const answer = selectedOption.dataset.value;
    userAnswers.push(answer);

    if (answer === questions[currentQuestionIndex].answer) {
        score++;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    clearInterval(timerInterval);

    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');

    scoreText.textContent = `${score}/${questions.length}`;

    const percentage = (score / questions.length) * 100;

    // Small timeout to allow the screen to display before animating circle
    setTimeout(() => {
        scoreCircle.style.setProperty('--percentage', `${percentage}%`);
    }, 100);

    if (percentage >= 80) {
        scoreMessage.textContent = 'Excellent! You have great knowledge of sustainability.';
    } else if (percentage >= 60) {
        scoreMessage.textContent = 'Good job! You know your stuff.';
    } else {
        scoreMessage.textContent = 'Keep learning! Sustainability is an important topic.';
    }

    renderReview();
}

function renderReview() {
    reviewContainer.innerHTML = '';

    questions.forEach((q, i) => {
        const userAnswer = userAnswers[i] || 'Not answered';
        const isCorrect = userAnswer === q.answer;

        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-item');

        let html = `<div class="review-question">${i + 1}. ${q.question}</div>`;

        if (isCorrect) {
            html += `<div class="review-answer correct">Your Answer: ${userAnswer} (Correct)</div>`;
        } else {
            html += `<div class="review-answer incorrect">Your Answer: ${userAnswer} (Incorrect)</div>`;
            html += `<div class="review-answer correct-answer-was">Correct Answer: ${q.answer}</div>`;
        }

        reviewItem.innerHTML = html;
        reviewContainer.appendChild(reviewItem);
    });
}

function resetQuiz() {
    resultScreen.classList.remove('active');
    scoreCircle.style.setProperty('--percentage', `0%`);
    startQuiz();
}

initQuiz();
