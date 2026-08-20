/* =====================================================
   CMA PREP PRO
   MAIN APPLICATION
===================================================== */


/* ================= STATE ================= */

const AppState = {

  level:
    localStorage.getItem("cma_level")
    || "foundation",

  paperId:
    localStorage.getItem("cma_paper")
    || "P1",

  screen: "dashboard",

  theme:
    localStorage.getItem("cma_theme")
    || "light",

  test: null,

  results:
    JSON.parse(
      localStorage.getItem("cma_results")
      || "[]"
    )

};


/* ================= DOM ================= */

const $ = id =>
  document.getElementById(id);


/* ================= INITIALIZE ================= */

document.addEventListener(
  "DOMContentLoaded",
  init
);


function init() {

  document.body.classList.toggle(
    "dark",
    AppState.theme === "dark"
  );

  setupNavigation();

  setupTheme();

  setupCourseButtons();

  setupProfile();

  setupMockSelectors();

  setupQuizSelectors();

  setupNotesSelectors();

  renderAll();

}


/* ================= NAVIGATION ================= */

function setupNavigation() {

  document
    .querySelectorAll("[data-screen]")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          const screen =
            button.dataset.screen;

          showScreen(screen);

        }
      );

    });

}


function showScreen(screen) {

  AppState.screen = screen;

  document
    .querySelectorAll(".screen")
    .forEach(section => {

      section.classList.remove("active");

    });

  const target =
    $(`${screen}Screen`);

  if (target) {

    target.classList.add("active");

  }


  document
    .querySelectorAll(".nav-btn")
    .forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.screen === screen
      );

    });


  if (screen === "syllabus") {

    renderSyllabus();

  }

  if (screen === "notes") {

    renderNotes();

  }

  if (screen === "mocks") {

    renderMockList();

  }

  if (screen === "quiz") {

    renderQuizSetup();

  }

  if (screen === "practice") {

    renderPractice();

  }

  if (screen === "analytics") {

    renderAnalytics();

  }

}


/* ================= COURSE ================= */

function setupCourseButtons() {

  $("changeCourseBtn")
    .addEventListener(
      "click",
      () => {

        showScreen("profile");
        $("profileLevelSelect").focus();

      }
    );

  $("settingsBtn")
    .addEventListener(
      "click",
      () => showScreen("profile")
    );

}


function changeCourse() {

  const level = $("profileLevelSelect").value;

  AppState.level = level;

  const papers =
    getCurrentPapers(
      AppState.level
    );

  if (papers.length) {

    AppState.paperId =
      papers[0].id;

  }

  saveSettings();

  renderAll();

  showScreen("dashboard");

}


function saveSettings() {

  localStorage.setItem(
    "cma_level",
    AppState.level
  );

  localStorage.setItem(
    "cma_paper",
    AppState.paperId
  );

}


/* ================= THEME ================= */

function setupTheme() {

  $("themeBtn")
    .addEventListener(
      "click",
      () => {

        AppState.theme =
          AppState.theme === "dark"
            ? "light"
            : "dark";

        document.body.classList.toggle(
          "dark",
          AppState.theme === "dark"
        );

        localStorage.setItem(
          "cma_theme",
          AppState.theme
        );

      }
    );

}


/* ================= PROFILE ================= */

function setupProfile() {

  $("saveProfileBtn")
    .addEventListener(
      "click",
      () => {

        const level =
          $("profileLevelSelect").value;

        AppState.level = level;

        const papers =
          getCurrentPapers(level);

        if (papers.length) {

          AppState.paperId =
            papers[0].id;

        }

        saveSettings();

        renderAll();

        alert(
          "Course level updated successfully."
        );

      }
    );

}


/* ================= DASHBOARD ================= */

function renderDashboard() {

  const papers =
    getCurrentPapers(
      AppState.level
    );

  const paper =
    getPaper(
      AppState.level,
      AppState.paperId
    );

  $("currentCourse").textContent =
    CMA_DATA[
      AppState.level
    ].name;

  $("currentPaper").textContent =
    paper
      ? `${paper.id} — ${paper.name}`
      : "Select a paper";


  $("statMocks").textContent =
    MOCK_COUNT;


  const totalQuestions =
    AppState.results.reduce(
      (sum, result) =>
        sum + result.total,
      0
    );

  const correct =
    AppState.results.reduce(
      (sum, result) =>
        sum + result.correct,
      0
    );

  $("statQuestions").textContent =
    totalQuestions;


  const accuracy =
    totalQuestions
      ? Math.round(
          correct /
          totalQuestions *
          100
        )
      : 0;

  $("statAccuracy").textContent =
    `${accuracy}%`;


  const progress =
    Math.min(
      100,
      Math.round(
        totalQuestions / 30 * 100
      )
    );

  $("overallProgress").textContent =
    `${progress}%`;

  $("overallProgressBar").style.width =
    `${progress}%`;

  $("progressMessage").textContent =
    totalQuestions
      ? "Keep practising and review your weak topics."
      : "Start your first topic to begin tracking progress.";

}


/* ================= SYLLABUS ================= */

function renderSyllabus() {

  const container =
    $("syllabusContent");

  const papers =
    getCurrentPapers(
      AppState.level
    );

  container.innerHTML =
    papers.map(
      paper => `

      <article class="paper-card">

        <div
          class="paper-header"
          data-paper="${paper.id}"
        >

          <div>

            <span class="paper-code">
              ${paper.id}
            </span>

            <h3>
              ${paper.name}
            </h3>

            <p>
              ${paper.topics.length}
              syllabus topics
            </p>

          </div>

          <span>⌄</span>

        </div>

        <div class="topic-list">

          ${paper.topics.map(
            topic => `

            <div class="topic-item">

              <span>
                ${topic}
              </span>

              <button
                data-note-paper="${paper.id}"
                data-note-topic="${topic}"
              >
                Study →
              </button>

            </div>

          `
          ).join("")}

        </div>

      </article>

    `
    ).join("");


  container
    .querySelectorAll(".paper-header")
    .forEach(header => {

      header.addEventListener(
        "click",
        () => {

          header
            .parentElement
            .classList.toggle("open");

        }
      );

    });


  container
    .querySelectorAll("[data-note-paper]")
    .forEach(button => {

      button.addEventListener(
        "click",
        event => {

          event.stopPropagation();

          AppState.paperId =
            button.dataset.notePaper;

          saveSettings();

          showScreen("notes");

          populateNoteTopics(
            button.dataset.noteTopic
          );

        }
      );

    });

}


/* ================= NOTES ================= */

function setupNotesSelectors() {

  $("notesLevelSelect")
    .addEventListener(
      "change",
      () => {

        AppState.level =
          $("notesLevelSelect").value;

        const papers =
          getCurrentPapers(AppState.level);

        AppState.paperId =
          papers.length
            ? papers[0].id
            : "";

        saveSettings();

        populateNoteTopics();

      }
    );

  $("notesPaperSelect")
    .addEventListener(
      "change",
      () => {

        AppState.paperId =
          $("notesPaperSelect").value;

        saveSettings();

        populateNoteTopics();

      }
    );

  $("notesTopicSelect")
    .addEventListener(
      "change",
      renderNotes
    );

}


function renderNotes() {

  populateNoteTopics();

}


function populateNoteTopics(
  selectedTopic = null
) {

  $("notesLevelSelect").value =
    AppState.level;

  const paperSelect =
    $("notesPaperSelect");

  const topicSelect =
    $("notesTopicSelect");

  selectedTopic =
    selectedTopic ||
    topicSelect.value;


  const papers =
    getCurrentPapers(
      AppState.level
    );


  paperSelect.innerHTML =
    papers.map(
      paper => `

      <option
        value="${paper.id}"
        ${paper.id === AppState.paperId ? "selected" : ""}
      >
        ${paper.id} — ${paper.name}
      </option>

    `
    ).join("");


  const paper =
    getPaper(
      AppState.level,
      AppState.paperId
    );

  if (!paper) return;


  topicSelect.innerHTML =
    paper.topics.map(
      topic => `

      <option value="${topic}">
        ${topic}
      </option>

    `
    ).join("");


  if (selectedTopic) {

    topicSelect.value =
      selectedTopic;

  }


  renderSelectedNote();

}


function renderSelectedNote() {

  const paper =
    getPaper(
      AppState.level,
      AppState.paperId
    );

  if (!paper) return;


  const topic =
    $("notesTopicSelect").value;

  const note =
    getNote(
      AppState.level,
      AppState.paperId,
      topic
    );


  $("notesContent").innerHTML = `

    <article class="note-card">

      <span class="eyebrow">
        ${paper.id}
      </span>

      <div class="note-meta">
        <span>Chapter ${note.chapter}</span>
        <span>${note.type}</span>
        <span>${AppState.level}</span>
      </div>

      <h2>
        ${note.topic}
      </h2>

      <p>
        ${note.paper}
      </p>


      <div class="note-section">

        <h3>📌 Meaning</h3>

        <p>
          ${note.definition}
        </p>

      </div>


      <div class="note-section">

        <h3>🧠 Core Concepts</h3>

        <ul>

          ${note.concepts.map(
            item => `<li>${item}</li>`
          ).join("")}

        </ul>

      </div>


      <div class="note-section">

        <h3>🎯 Exam Focus</h3>

        <ul>

          ${note.examPoints.map(
            item => `<li>${item}</li>`
          ).join("")}

        </ul>

      </div>


      <div class="note-section">

        <h3>⚡ Quick Revision</h3>

        <ul>

          ${note.quickRevision.map(
            item => `<li>${item}</li>`
          ).join("")}

        </ul>

      </div>

      <div class="note-section formula-section">

        <h3>▣ Formulae / Answer Frame</h3>

        <ul>

          ${note.formulae.map(
            item => `<li>${item}</li>`
          ).join("")}

        </ul>

      </div>

      <div class="note-section">

        <h3>✦ Worked Study Prompts</h3>

        <ol class="study-prompts">

          ${note.examples.map(
            item => `<li>${item}</li>`
          ).join("")}

        </ol>

      </div>

      <div class="note-section note-warning">

        <h3>! Common Mistakes</h3>

        <ul>

          ${note.mistakes.map(
            item => `<li>${item}</li>`
          ).join("")}

        </ul>

      </div>

      <div class="note-section checklist-section">

        <h3>□ Chapter Checklist</h3>

        <ul>

          ${note.checklist.map(
            item => `<li>${item}</li>`
          ).join("")}

        </ul>

      </div>


      <div class="exam-box">

        <strong>
          Study tip:
        </strong>

        Understand the concept first,
        then practise questions from
        this topic.

      </div>

    </article>

  `;

}


/* ================= MOCK SELECTORS ================= */

function setupMockSelectors() {

  $("mockPaperSelect")
    .addEventListener(
      "change",
      () => {

        AppState.paperId =
          $("mockPaperSelect").value;

        saveSettings();

        renderMockList();

      }
    );

}


function renderMockSelectors() {

  const paperSelect =
    $("mockPaperSelect");

  const papers =
    getCurrentPapers(
      AppState.level
    );


  paperSelect.innerHTML =
    papers.map(
      paper => `

      <option
        value="${paper.id}"
        ${paper.id === AppState.paperId ? "selected" : ""}
      >
        ${paper.id} — ${paper.name}
      </option>

    `
    ).join("");


  const mockSelect =
    $("mockNumberSelect");

  mockSelect.innerHTML =
    Array.from(
      { length: MOCK_COUNT },
      (_, i) => `

      <option value="${i + 1}">
        Mock Test ${i + 1}
      </option>

      `
    ).join("");

}


/* ================= MOCK LIST ================= */

function renderMockList() {

  renderMockSelectors();

  const container =
    $("mockList");

  const paper =
    getPaper(
      AppState.level,
      AppState.paperId
    );

  if (!paper) return;


  container.innerHTML = `

    <div class="mock-card">

      <div>

        <small>
          ${paper.id}
        </small>

        <h3>
          ${paper.name}
        </h3>

        <p>
          20 exam-oriented questions • 20 minutes
        </p>

      </div>

      <button
        id="startSelectedMock"
        class="primary-btn"
      >
        Start Mock
      </button>

    </div>

  `;


  $("startSelectedMock")
    .addEventListener(
      "click",
      () => {

        const number =
          Number(
            $("mockNumberSelect").value
          );

        startMock(
          AppState.level,
          AppState.paperId,
          number
        );

      }
    );

}


/* ================= QUIZ LAB ================= */

function setupQuizSelectors() {

  $("quizPaperSelect").addEventListener("change", renderQuizSetup);
  $("quizTopicSelect").addEventListener("change", renderQuizSetup);
  $("quizDifficultySelect").addEventListener("change", renderQuizSetup);
  $("quizLengthSelect").addEventListener("change", renderQuizSetup);

}


function renderQuizSetup() {

  const paperSelect = $("quizPaperSelect");
  const topicSelect = $("quizTopicSelect");
  const papers = getCurrentPapers(AppState.level);
  const selectedPaperId = paperSelect.value || AppState.paperId;
  const selectedTopic = topicSelect.value || "All";
  const paper = getPaper(AppState.level, selectedPaperId) || papers[0];

  paperSelect.innerHTML = papers.map(paperOption => `
    <option value="${paperOption.id}" ${paperOption.id === (paper && paper.id) ? "selected" : ""}>
      ${paperOption.id} — ${paperOption.name}
    </option>
  `).join("");

  if (!paper) return;

  topicSelect.innerHTML = `
    <option value="All">All topics</option>
    ${paper.topics.map(topic => `<option value="${topic}">${topic}</option>`).join("")}
  `;

  if (paper.topics.includes(selectedTopic)) {

    topicSelect.value = selectedTopic;

  }

  renderQuizCard(paper);

}


function renderQuizCard(paper) {

  $("quizContent").innerHTML = `
    <div class="quiz-launch-card">
      <div>
        <span class="eyebrow">READY WHEN YOU ARE</span>
        <h3>${paper.id} · ${paper.name}</h3>
        <p>Questions are generated from the selected paper and scored instantly.</p>
      </div>
      <button id="startQuizBtn" class="primary-btn">Start Quiz</button>
    </div>
  `;

  $("startQuizBtn").addEventListener("click", startQuiz);

}


function startQuiz() {

  const paperId = $("quizPaperSelect").value;
  const topic = $("quizTopicSelect").value;
  const difficulty = $("quizDifficultySelect").value;
  const length = Number($("quizLengthSelect").value);
  const questions = buildQuestionBank(AppState.level, paperId, 120)
    .filter(question =>
      (topic === "All" || question.topic === topic) &&
      (difficulty === "All" || question.difficulty === difficulty)
    )
    .sort(() => Math.random() - .5)
    .slice(0, length);

  if (!questions.length) {
    alert("No questions match those filters. Try all topics or difficulties.");
    return;
  }

  AppState.quiz = {
    questions,
    current: 0,
    score: 0,
    answered: false
  };

  renderQuizQuestion();

}


function renderQuizQuestion() {

  const quiz = AppState.quiz;
  const question = quiz.questions[quiz.current];

  $("quizContent").innerHTML = `
    <div class="quiz-progress-row">
      <span>Question ${quiz.current + 1} of ${quiz.questions.length}</span>
      <strong>${quiz.score} correct</strong>
    </div>
    <div class="question-card quiz-question-card">
      <span class="eyebrow">${question.difficulty} · ${question.topic}</span>
      <h3>${question.question}</h3>
      <div class="quiz-options">
        ${question.options.map((option, index) => `
          <button class="option" data-quiz-answer="${index}">
            ${String.fromCharCode(65 + index)}. ${option}
          </button>
        `).join("")}
      </div>
      <div id="quizFeedback" class="quiz-feedback hidden"></div>
    </div>
  `;

  $("quizContent").querySelectorAll("[data-quiz-answer]").forEach(button => {
    button.addEventListener("click", () => answerQuiz(Number(button.dataset.quizAnswer)));
  });

}


function answerQuiz(selected) {

  const quiz = AppState.quiz;

  if (quiz.answered) return;

  const question = quiz.questions[quiz.current];
  const buttons = $("quizContent").querySelectorAll("[data-quiz-answer]");
  const correct = selected === question.answer;

  quiz.answered = true;

  buttons.forEach(button => {
    button.disabled = true;
    const answer = Number(button.dataset.quizAnswer);

    if (answer === question.answer) button.classList.add("correct");
    if (answer === selected && !correct) button.classList.add("incorrect");
  });

  if (correct) quiz.score++;

  const feedback = $("quizFeedback");
  feedback.className = `quiz-feedback ${correct ? "success" : "error"}`;
  feedback.innerHTML = `
    <strong>${correct ? "Correct" : "Review this one"}</strong>
    <span>${correct ? "Great recall." : `Correct answer: ${question.options[question.answer]}`}</span>
  `;

  const nextButton = document.createElement("button");
  nextButton.className = "primary-btn quiz-next-btn";
  nextButton.textContent = quiz.current === quiz.questions.length - 1 ? "See Results" : "Next Question";
  nextButton.addEventListener("click", nextQuizQuestion);
  feedback.appendChild(nextButton);

}


function nextQuizQuestion() {

  const quiz = AppState.quiz;

  if (quiz.current === quiz.questions.length - 1) {
    const accuracy = Math.round(quiz.score / quiz.questions.length * 100);

    $("quizContent").innerHTML = `
      <div class="quiz-result-card">
        <span class="eyebrow">QUIZ COMPLETE</span>
        <h3>${quiz.score}/${quiz.questions.length}</h3>
        <p>${accuracy}% accuracy. Keep the momentum going with another focused set.</p>
        <button id="retryQuizBtn" class="primary-btn">Try Again</button>
      </div>
    `;

    $("retryQuizBtn").addEventListener("click", startQuiz);
    AppState.quiz = null;
    return;
  }

  quiz.current++;
  quiz.answered = false;
  renderQuizQuestion();

}


/* ================= START MOCK ================= */

function startMock(
  level,
  paperId,
  mockNumber
) {

  const mock =
    getMock(
      level,
      paperId,
      mockNumber
    );

  if (!mock) {

    alert(
      "Unable to create this mock test."
    );

    return;

  }


  AppState.test = {

    ...mock,

    current: 0,

    answers:
      Array(mock.questions.length)
        .fill(null),

    remaining:
      mock.duration,

    timer: null

  };


  $("testPaperName").textContent =
    `${mock.id} — ${mock.paper}`;

  $("testTitle").textContent =
    mock.title;


  $("questionTotal").textContent =
    mock.questions.length;


  $("testModal")
    .classList.remove("hidden");


  renderQuestion();

  startTimer();

}


/* ================= TIMER ================= */

function startTimer() {

  stopTimer();


  AppState.test.timer =
    setInterval(
      () => {

        AppState.test.remaining--;

        renderTimer();


        if (
          AppState.test.remaining <= 0
        ) {

          finishTest();

        }

      },
      1000
    );


  renderTimer();

}


function stopTimer() {

  if (
    AppState.test &&
    AppState.test.timer
  ) {

    clearInterval(
      AppState.test.timer
    );

  }

}


function renderTimer() {

  const seconds =
    Math.max(
      0,
      AppState.test.remaining
    );

  const minutes =
    Math.floor(
      seconds / 60
    );

  const secs =
    seconds % 60;


  $("testTimer").textContent =
    `${String(minutes).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

}


/* ================= QUESTION ================= */

function renderQuestion() {

  const test =
    AppState.test;

  const question =
    test.questions[
      test.current
    ];


  $("questionNumber").textContent =
    test.current + 1;


  $("questionProgressBar").style.width =
    `${((test.current + 1) / test.questions.length) * 100}%`;


  $("questionArea").innerHTML = `

    <div class="question-card">

      <span class="eyebrow">
        ${question.difficulty} · ${question.questionType}
      </span>

      <small class="question-skill">
        Exam skill: ${question.examSkill} · ${question.marks} mark
      </small>

      <h3>
        ${question.question}
      </h3>

      ${question.options.map(
        (option, index) => `

        <button
          class="option ${
            test.answers[test.current] === index
              ? "selected"
              : ""
          }"
          data-option="${index}"
        >

          ${String.fromCharCode(65 + index)}.
          ${option}

        </button>

      `
      ).join("")}

    </div>

  `;


  $("questionArea")
    .querySelectorAll(".option")
    .forEach(option => {

      option.addEventListener(
        "click",
        () => {

          test.answers[test.current] =
            Number(
              option.dataset.option
            );

          renderQuestion();

        }
      );

    });

  renderQuestionPalette();


  $("prevQuestionBtn").onclick =
    () => {

      if (test.current > 0) {

        test.current--;

        renderQuestion();

      }

    };


  $("nextQuestionBtn").onclick =
    () => {

      if (
        test.current <
        test.questions.length - 1
      ) {

        test.current++;

        renderQuestion();

      } else {

        finishTest();

      }

    };


  $("nextQuestionBtn").textContent =
    test.current ===
    test.questions.length - 1
      ? "Submit Test"
      : "Next →";

}


function renderQuestionPalette() {

  const test = AppState.test;

  $("questionPalette").innerHTML =
    test.questions.map((question, index) => `
      <button
        class="palette-btn ${index === test.current ? "current" : ""} ${test.answers[index] !== null ? "answered" : ""}"
        data-question-index="${index}"
        title="Question ${index + 1}${test.answers[index] !== null ? " answered" : " unanswered"}"
      >
        ${index + 1}
      </button>
    `).join("");

  $("questionPalette")
    .querySelectorAll("[data-question-index]")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          test.current =
            Number(button.dataset.questionIndex);

          renderQuestion();

        }
      );

    });

}


/* ================= FINISH TEST ================= */

function finishTest() {

  if (!AppState.test) return;

  stopTimer();


  const test =
    AppState.test;


  let correct = 0;


  test.questions.forEach(
    (question, index) => {

      if (
        test.answers[index] ===
        question.answer
      ) {

        correct++;

      }

    }
  );


  const total =
    test.questions.length;

  const wrong =
    total - correct;


  const accuracy =
    Math.round(
      correct / total * 100
    );


  const result = {

    id: test.id,

    paper: test.paper,

    mock: test.number,

    total,

    correct,

    wrong,

    accuracy,

    date:
      new Date().toISOString()

  };


  AppState.results.push(
    result
  );


  localStorage.setItem(
    "cma_results",
    JSON.stringify(
      AppState.results
    )
  );


  $("testModal")
    .classList.add("hidden");


  $("resultScore").textContent =
    `${correct}/${total}`;

  $("resultAccuracy").textContent =
    `${accuracy}%`;

  $("resultCorrect").textContent =
    correct;

  $("resultWrong").textContent =
    wrong;


  $("resultModal")
    .classList.remove("hidden");


  AppState.test = null;

  renderDashboard();

}


/* ================= RESULT CLOSE ================= */

$("closeResultBtn")
  .addEventListener(
    "click",
    () => {

      $("resultModal")
        .classList.add("hidden");

      showScreen("dashboard");

    }
  );


/* ================= PRACTICE ================= */

function renderPractice() {

  const paper =
    getPaper(
      AppState.level,
      AppState.paperId
    );

  if (!paper) return;


  const questions =
    buildQuestionBank(
      AppState.level,
      AppState.paperId,
      1
    );


  const question =
    questions[0];


  $("practiceContent").innerHTML = `

    <div class="question-card">

      <span class="eyebrow">
        ${question.difficulty}
      </span>

      <p>
        ${question.topic}
      </p>

      <h3>
        ${question.question}
      </h3>

      ${question.options.map(
        (option,index) => `

        <button
          class="option"
          data-answer="${index}"
        >
          ${String.fromCharCode(65 + index)}.
          ${option}
        </button>

      `
      ).join("")}

    </div>

  `;


  $("practiceContent")
    .querySelectorAll("[data-answer]")
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          const selected =
            Number(
              button.dataset.answer
            );

          const buttons =
            $("practiceContent")
              .querySelectorAll(
                "[data-answer]"
              );


          buttons.forEach(
            b => b.disabled = true
          );


          if (
            selected ===
            question.answer
          ) {

            button.classList.add(
              "selected"
            );

            alert(
              "Correct! 🎉"
            );

          } else {

            button.style.borderColor =
              "var(--danger)";

            alert(
              `Incorrect. Correct answer: ${
                question.options[
                  question.answer
                ]
              }`
            );

          }

        }
      );

    });

}


/* ================= ANALYTICS ================= */

function renderAnalytics() {

  const container =
    $("analyticsContent");


  if (!AppState.results.length) {

    container.innerHTML = `

      <div class="analytics-card">

        <h3>
          No test data yet
        </h3>

        <p>
          Complete a mock test to see your
          performance analytics.
        </p>

      </div>

    `;

    return;

  }


  const totalTests =
    AppState.results.length;


  const totalQuestions =
    AppState.results.reduce(
      (sum,r) => sum + r.total,
      0
    );


  const totalCorrect =
    AppState.results.reduce(
      (sum,r) => sum + r.correct,
      0
    );


  const accuracy =
    Math.round(
      totalCorrect /
      totalQuestions *
      100
    );


  container.innerHTML = `

    <div class="analytics-card">

      <div class="analytics-row">
        <span>Tests completed</span>
        <strong>${totalTests}</strong>
      </div>

      <div class="analytics-row">
        <span>Questions attempted</span>
        <strong>${totalQuestions}</strong>
      </div>

      <div class="analytics-row">
        <span>Total correct</span>
        <strong>${totalCorrect}</strong>
      </div>

      <div class="analytics-row">
        <span>Overall accuracy</span>
        <strong>${accuracy}%</strong>
      </div>

    </div>


    ${AppState.results
      .slice()
      .reverse()
      .slice(0,10)
      .map(
        result => `

        <div class="analytics-card">

          <div class="analytics-row">

            <span>
              ${result.paper}
              — Mock ${result.mock}
            </span>

            <strong>
              ${result.accuracy}%
            </strong>

          </div>

        </div>

      `
      )
      .join("")}

  `;

}


/* ================= RENDER ALL ================= */

function renderAll() {

  renderDashboard();

  renderSyllabus();

  populateNoteTopics();

  renderMockSelectors();

  renderMockList();

  renderAnalytics();


  $("profileLevelSelect").value =
    AppState.level;

}


/* ================= KEYBOARD SUPPORT ================= */

document.addEventListener(
  "keydown",
  event => {

    if (
      !AppState.test ||
      $("testModal")
        .classList.contains("hidden")
    ) return;


    if (event.key === "ArrowLeft") {

      if (
        AppState.test.current > 0
      ) {

        AppState.test.current--;

        renderQuestion();

      }

    }


    if (event.key === "ArrowRight") {

      if (
        AppState.test.current <
        AppState.test.questions.length - 1
      ) {

        AppState.test.current++;

        renderQuestion();

      }

    }

  }
);