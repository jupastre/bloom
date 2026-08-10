/* ============================================
   BLOOM — COMPASS JAVASCRIPT
   Career Reflection + CV Matcher
   ============================================ */

(function () {
  "use strict";

  const compassWorkspace =
    document.getElementById("compassWorkspace");

  if (!compassWorkspace) return;


  /* ============================================
     CAREER REFLECTION DATA
     ============================================ */

  const questions = [
    {
      title: "What kind of activity feels most natural to you?",
      description: "Choose the option that sounds most like you.",
      options: [
        {
          label: "Organising people, tasks or routines",
          detail: "I like creating order and keeping things moving.",
          scores: {
            organisation: 4,
            planning: 3,
            leadership: 1
          }
        },
        {
          label: "Listening, supporting and guiding people",
          detail: "People often come to me when they need help.",
          scores: {
            communication: 3,
            empathy: 4,
            leadership: 2
          }
        },
        {
          label: "Solving practical problems",
          detail: "I enjoy finding a clear way forward.",
          scores: {
            problemSolving: 4,
            analysis: 3,
            adaptability: 2
          }
        },
        {
          label: "Creating ideas, content or experiences",
          detail: "I enjoy making something new or improving how it feels.",
          scores: {
            creativity: 4,
            communication: 2,
            adaptability: 2
          }
        }
      ]
    },

    {
      title: "What do people usually ask for your help with?",
      description: "Think about work, family, volunteering or everyday life.",
      options: [
        {
          label: "Planning and keeping track of details",
          detail: "Schedules, budgets, documents or events.",
          scores: {
            organisation: 4,
            planning: 4,
            analysis: 1
          }
        },
        {
          label: "Explaining things clearly",
          detail: "Helping others understand information or next steps.",
          scores: {
            communication: 4,
            empathy: 2,
            leadership: 1
          }
        },
        {
          label: "Making decisions during difficult moments",
          detail: "Staying calm and choosing a practical response.",
          scores: {
            problemSolving: 4,
            leadership: 3,
            adaptability: 2
          }
        },
        {
          label: "Improving how something looks or works",
          detail: "Finding a better, clearer or more engaging approach.",
          scores: {
            creativity: 4,
            problemSolving: 2,
            analysis: 1
          }
        }
      ]
    },

    {
      title: "Which working environment would suit you best?",
      description: "There is no right answer. Choose what would help you thrive.",
      options: [
        {
          label: "A structured team with clear responsibilities",
          detail: "I prefer organised processes and defined priorities.",
          scores: {
            organisation: 3,
            planning: 3,
            communication: 1
          }
        },
        {
          label: "A people-focused role with regular interaction",
          detail: "I gain energy from supporting or collaborating with others.",
          scores: {
            communication: 3,
            empathy: 3,
            leadership: 2
          }
        },
        {
          label: "A flexible role with varied challenges",
          detail: "I enjoy variety and learning as I go.",
          scores: {
            adaptability: 4,
            problemSolving: 3,
            creativity: 1
          }
        },
        {
          label: "Independent work with room for creativity",
          detail: "I value autonomy and space to develop ideas.",
          scores: {
            creativity: 4,
            analysis: 2,
            adaptability: 2
          }
        }
      ]
    },

    {
      title: "What would you like more of in your next chapter?",
      description: "Choose the outcome that matters most right now.",
      options: [
        {
          label: "Stability and clear progression",
          detail: "A reliable role where I can build confidence over time.",
          scores: {
            planning: 4,
            organisation: 3,
            analysis: 1
          }
        },
        {
          label: "Purpose and meaningful contact with people",
          detail: "Work where I can support, guide or make a difference.",
          scores: {
            empathy: 4,
            communication: 3,
            leadership: 1
          }
        },
        {
          label: "Learning and a fresh challenge",
          detail: "A chance to develop new skills and try something different.",
          scores: {
            adaptability: 4,
            problemSolving: 2,
            creativity: 2
          }
        },
        {
          label: "Autonomy and creative expression",
          detail: "More control over how I work and what I create.",
          scores: {
            creativity: 4,
            planning: 1,
            communication: 1
          }
        }
      ]
    },

    {
      title: "How confident do you currently feel with digital tools?",
      description: "This helps Bloom suggest a realistic development plan.",
      options: [
        {
          label: "Very confident",
          detail: "I learn new tools quickly and use them regularly.",
          scores: {
            digital: 4,
            adaptability: 2,
            analysis: 1
          }
        },
        {
          label: "Comfortable with everyday tools",
          detail: "I can manage email, documents and online services.",
          scores: {
            digital: 3,
            adaptability: 1
          }
        },
        {
          label: "I can use them, but I need more practice",
          detail: "I want to feel faster and more independent.",
          scores: {
            digital: 2,
            planning: 1
          }
        },
        {
          label: "I often feel unsure",
          detail: "I would benefit from patient, structured support.",
          scores: {
            digital: 1,
            planning: 2
          }
        }
      ]
    },

    {
      title: "What is your preferred way to move forward?",
      description: "Choose the kind of support you would use first.",
      options: [
        {
          label: "A clear step-by-step action plan",
          detail: "I want structure and practical milestones.",
          scores: {
            planning: 4,
            organisation: 3
          }
        },
        {
          label: "Personal guidance and encouragement",
          detail: "I would value feedback from a mentor or coach.",
          scores: {
            empathy: 2,
            communication: 3,
            leadership: 1
          }
        },
        {
          label: "Hands-on learning",
          detail: "I learn best by completing real tasks or projects.",
          scores: {
            adaptability: 3,
            problemSolving: 3,
            digital: 2
          }
        },
        {
          label: "Space to explore different possibilities",
          detail: "I want to compare paths before committing.",
          scores: {
            creativity: 3,
            analysis: 3,
            adaptability: 2
          }
        }
      ]
    }
  ];


  /* ============================================
     CAREER MATCH DATA
     ============================================ */

  const careers = [
    {
      title: "Operations Coordinator",
      weights: {
        organisation: 5,
        planning: 5,
        communication: 3,
        problemSolving: 3,
        leadership: 2,
        digital: 2
      },
      reason:
        "Your ability to organise details, coordinate tasks and solve practical problems fits operational work."
    },

    {
      title: "Customer Success Specialist",
      weights: {
        communication: 5,
        empathy: 5,
        problemSolving: 3,
        adaptability: 3,
        digital: 2
      },
      reason:
        "This path combines communication, empathy and practical support for customers."
    },

    {
      title: "Project Support Officer",
      weights: {
        organisation: 5,
        planning: 5,
        communication: 3,
        analysis: 3,
        digital: 2
      },
      reason:
        "Project support values structure, follow-through, clear communication and attention to detail."
    },

    {
      title: "HR or People Operations Assistant",
      weights: {
        empathy: 5,
        communication: 4,
        organisation: 3,
        planning: 2,
        leadership: 2
      },
      reason:
        "Your people skills and ability to create structure can support employee-focused work."
    },

    {
      title: "Community Programme Coordinator",
      weights: {
        empathy: 5,
        communication: 4,
        organisation: 4,
        leadership: 3,
        planning: 3
      },
      reason:
        "This path connects organisation with meaningful work, community support and relationship building."
    },

    {
      title: "Content and Communications Assistant",
      weights: {
        creativity: 5,
        communication: 5,
        planning: 2,
        digital: 3,
        adaptability: 2
      },
      reason:
        "Your creative thinking and communication strengths could support content, campaigns and digital communication."
    }
  ];


  const skillNames = {
    organisation: "Organisation",
    planning: "Planning",
    communication: "Communication",
    empathy: "Empathy",
    problemSolving: "Problem solving",
    leadership: "Leadership",
    adaptability: "Adaptability",
    creativity: "Creativity",
    analysis: "Analytical thinking",
    digital: "Digital confidence"
  };


  /* ============================================
     CV MATCHER DATA
     ============================================ */

  const cvSkillDictionary = {
    "UX Research": [
      "ux research",
      "user research",
      "user interviews",
      "usability testing"
    ],

    "UI Design": [
      "ui design",
      "user interface",
      "interface design",
      "visual design"
    ],

    Figma: [
      "figma"
    ],

    Prototyping: [
      "prototype",
      "prototyping",
      "interactive prototype"
    ],

    Wireframing: [
      "wireframe",
      "wireframing"
    ],

    Accessibility: [
      "accessibility",
      "wcag",
      "inclusive design",
      "accessible design"
    ],

    "Design Systems": [
      "design system",
      "design systems",
      "component library"
    ],

    HTML: [
      "html",
      "html5"
    ],

    CSS: [
      "css",
      "css3",
      "sass",
      "scss"
    ],

    JavaScript: [
      "javascript",
      "es6"
    ],

    React: [
      "react",
      "react.js",
      "reactjs"
    ],

    Git: [
      "git",
      "github"
    ],

    Excel: [
      "excel",
      "microsoft excel",
      "pivot table"
    ],

    SAP: [
      "sap"
    ],

    Bookkeeping: [
      "bookkeeping",
      "accounts payable",
      "accounts receivable"
    ],

    Payroll: [
      "payroll"
    ],

    VAT: [
      "vat",
      "value added tax"
    ]
  };


  const cvOpportunities = [
    {
      title: "Junior UX Designer",
      company: "Bloom Digital",
      description:
        "Support user research, wireframing and interface design.",
      skills: [
        "UX Research",
        "UI Design",
        "Figma",
        "Wireframing",
        "Prototyping"
      ]
    },

    {
      title: "Product Design Intern",
      company: "HerTech",
      description:
        "Create accessible digital products and reusable components.",
      skills: [
        "Figma",
        "Prototyping",
        "Accessibility",
        "Design Systems",
        "UX Research"
      ]
    },

    {
      title: "Junior Front-End Developer",
      company: "Bright Studio",
      description:
        "Build responsive and accessible web interfaces.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Git",
        "Accessibility"
      ]
    },

    {
      title: "Accounts Assistant",
      company: "Finance Together",
      description:
        "Support reconciliations, invoices and financial reporting.",
      skills: [
        "Excel",
        "SAP",
        "Bookkeeping",
        "VAT",
        "Payroll"
      ]
    }
  ];


  /* ============================================
     STATE
     ============================================ */

  const state = {
    current: 0,
    answers: new Array(questions.length).fill(null),
    scores: {}
  };


  /* ============================================
     ELEMENTS — CAREER REFLECTION
     ============================================ */

  const startButton =
    document.getElementById("startCompass");

  const workspace =
    document.getElementById("compassWorkspace");

  const questionContainer =
    document.getElementById("questionContainer");

  const nextButton =
    document.getElementById("nextButton");

  const backButton =
    document.getElementById("backButton");

  const formMessage =
    document.getElementById("formMessage");

  const progressText =
    document.getElementById("progressText");

  const progressPercent =
    document.getElementById("progressPercent");

  const progressBar =
    document.getElementById("progressBar");

  const assessmentPanel =
    document.getElementById("assessmentPanel");

  const analysisPanel =
    document.getElementById("analysisPanel");

  const resultsPanel =
    document.getElementById("resultsPanel");

  const restartButton =
    document.getElementById("restartButton");


  /* ============================================
     ELEMENTS — CV MATCH
     ============================================ */

  const cvFile =
    document.getElementById("cvFile");

  const cvFileName =
    document.getElementById("cvFileName");

  const removeCvButton =
    document.getElementById("removeCvButton");

  const cvText =
    document.getElementById("cvText");

  const analyseCvButton =
    document.getElementById("analyseCvButton");

  const exampleCvButton =
    document.getElementById("useExampleCvButton");

  const cvMessage =
    document.getElementById("cvMatcherMessage");

  const cvLoader =
    document.getElementById("cvAnalysisLoader");

  const cvResults =
    document.getElementById("cvMatcherResults");

  const detectedSkills =
    document.getElementById("detectedSkills");

  const cvOpportunityMatches =
    document.getElementById(
      "cvOpportunityMatches"
    );


  /* ============================================
     RENDER QUESTION
     ============================================ */

  function renderQuestion() {
    if (!questionContainer) return;

    const question =
      questions[state.current];

    const selectedAnswer =
      state.answers[state.current];


    questionContainer.innerHTML = `
      <fieldset class="compass-question">

        <legend class="visually-hidden">
          ${question.title}
        </legend>

        <div class="compass-question-number">
          Question ${state.current + 1}
        </div>

        <h3>
          ${question.title}
        </h3>

        <p>
          ${question.description}
        </p>

        <div class="compass-options">

          ${question.options
            .map(
              function (option, index) {
                return `
                  <div class="compass-option">

                    <input
                      type="radio"
                      id="question-${state.current}-option-${index}"
                      name="question-${state.current}"
                      value="${index}"
                      ${
                        selectedAnswer === index
                          ? "checked"
                          : ""
                      }
                    >

                    <label
                      for="question-${state.current}-option-${index}"
                    >

                      <span class="compass-option-copy">

                        <strong>
                          ${option.label}
                        </strong>

                        <span>
                          ${option.detail}
                        </span>

                      </span>

                    </label>

                  </div>
                `;
              }
            )
            .join("")}

        </div>

      </fieldset>
    `;


    const percent =
      Math.round(
        ((state.current + 1) /
          questions.length) *
          100
      );


    if (progressText) {
      progressText.textContent =
        `Question ${state.current + 1} of ${questions.length}`;
    }


    if (progressPercent) {
      progressPercent.textContent =
        `${percent}%`;
    }


    if (progressBar) {
      progressBar.style.width =
        `${percent}%`;
    }


    if (backButton) {
      backButton.disabled =
        state.current === 0;
    }


    if (nextButton) {
      nextButton.textContent =
        state.current ===
        questions.length - 1
          ? "See my Compass"
          : "Continue";
    }


    if (formMessage) {
      formMessage.textContent = "";
    }


    questionContainer
      .querySelectorAll(
        'input[type="radio"]'
      )
      .forEach(function (input) {

        input.addEventListener(
          "change",
          function () {

            state.answers[state.current] =
              Number(this.value);

            if (formMessage) {
              formMessage.textContent = "";
            }

          }
        );

      });


    const heading =
      questionContainer.querySelector("h3");


    if (heading) {
      heading.setAttribute(
        "tabindex",
        "-1"
      );
    }
  }


  /* ============================================
     CALCULATE CAREER SCORES
     ============================================ */

  function calculateScores() {
    const scores = {
      organisation: 0,
      planning: 0,
      communication: 0,
      empathy: 0,
      problemSolving: 0,
      leadership: 0,
      adaptability: 0,
      creativity: 0,
      analysis: 0,
      digital: 0
    };


    state.answers.forEach(
      function (
        answerIndex,
        questionIndex
      ) {

        const answer =
          questions[questionIndex]
            .options[answerIndex];


        Object.entries(
          answer.scores
        ).forEach(
          function ([skill, value]) {

            scores[skill] += value;

          }
        );

      }
    );


    state.scores = scores;

    return scores;
  }


  function normaliseSkillScores(
    scores
  ) {

    const maxScore =
      Math.max(
        ...Object.values(scores),
        1
      );


    return Object.fromEntries(
      Object.entries(scores).map(
        function ([key, value]) {

          return [
            key,
            Math.max(
              34,
              Math.round(
                (value / maxScore) *
                  96
              )
            )
          ];

        }
      )
    );
  }


  function getCareerMatches(scores) {

    return careers
      .map(function (career) {

        let weightedScore = 0;
        let possibleScore = 0;


        Object.entries(
          career.weights
        ).forEach(
          function ([skill, weight]) {

            weightedScore +=
              (scores[skill] || 0) *
              weight;

            possibleScore +=
              weight * 16;

          }
        );


        const raw =
          possibleScore
            ? (weightedScore /
                possibleScore) *
              100
            : 0;


        const match =
          Math.min(
            94,
            Math.max(
              45,
              Math.round(
                raw + 38
              )
            )
          );


        return {
          ...career,
          match
        };

      })
      .sort(
        function (a, b) {
          return b.match - a.match;
        }
      )
      .slice(0, 3);
  }


  /* ============================================
     PROFESSIONAL STYLE
     ============================================ */

  function getProfessionalStyle(
    scores
  ) {

    const combinations = [
      {
        value:
          scores.organisation +
          scores.planning,

        title:
          "The thoughtful organiser",

        description:
          "You naturally create structure, notice important details and help people move from uncertainty to a clear next step."
      },

      {
        value:
          scores.communication +
          scores.empathy,

        title:
          "The trusted connector",

        description:
          "You build confidence through listening, communication and a genuine understanding of other people."
      },

      {
        value:
          scores.problemSolving +
          scores.analysis,

        title:
          "The practical problem solver",

        description:
          "You are at your best when you can understand a challenge, evaluate options and find a workable solution."
      },

      {
        value:
          scores.creativity +
          scores.adaptability,

        title:
          "The adaptable creator",

        description:
          "You enjoy possibility, improvement and using new ideas to make work clearer, more useful or more engaging."
      }
    ];


    return combinations.sort(
      function (a, b) {
        return b.value - a.value;
      }
    )[0];
  }


  /* ============================================
     GROWTH AREAS
     ============================================ */

  function getGrowthAreas(
    normalisedScores
  ) {

    const ordered =
      Object.entries(
        normalisedScores
      ).sort(
        function (a, b) {
          return a[1] - b[1];
        }
      );


    const descriptions = {
      digital:
        "Build confidence with workplace digital tools",

      analysis:
        "Practise interpreting information and making evidence-based decisions",

      leadership:
        "Develop confidence influencing and guiding others",

      creativity:
        "Create more opportunities to practise idea generation",

      adaptability:
        "Build comfort with change and unfamiliar situations",

      empathy:
        "Strengthen active listening and user-centred communication",

      communication:
        "Practise concise professional communication",

      planning:
        "Use simple planning methods to turn goals into steps",

      organisation:
        "Create repeatable systems for managing priorities",

      problemSolving:
        "Practise breaking complex problems into smaller actions"
    };


    return ordered
      .slice(0, 3)
      .map(
        function ([skill]) {
          return descriptions[skill];
        }
      );
  }


  /* ============================================
     ACTION PLAN
     ============================================ */

  function createActionPlan(
    matches,
    normalisedScores
  ) {

    const weakestSkill =
      Object.entries(
        normalisedScores
      ).sort(
        function (a, b) {
          return a[1] - b[1];
        }
      )[0][0];


    const skillActions = {
      digital:
        "Complete one short digital-skills lesson and apply it to a practical task.",

      analysis:
        "Use a simple comparison table to evaluate three career options.",

      leadership:
        "Write down two examples where you guided, supported or influenced others.",

      creativity:
        "Create one small portfolio example, idea board or content sample.",

      adaptability:
        "Try one unfamiliar tool or task and record what you learned.",

      empathy:
        "Practise summarising another person's needs before offering a solution.",

      communication:
        "Rewrite your professional introduction in three clear sentences.",

      planning:
        "Break one career goal into weekly actions and deadlines.",

      organisation:
        "Create a simple tracker for learning, networking and applications.",

      problemSolving:
        "Document one challenge using problem, action and result."
    };


    return [
      {
        title:
          "Recognise your experience",

        text:
          "Write three stories that demonstrate your strongest transferable skills."
      },

      {
        title:
          "Explore your top match",

        text:
          `Research the daily responsibilities of a ${matches[0].title}.`
      },

      {
        title:
          "Strengthen one area",

        text:
          skillActions[weakestSkill]
      },

      {
        title:
          "Take one visible step",

        text:
          "Update your LinkedIn summary or contact one person working in a relevant role."
      }
    ];
  }


  /* ============================================
     RENDER CAREER RESULTS
     ============================================ */

  function renderResults() {

    const scores =
      calculateScores();


    const normalised =
      normaliseSkillScores(
        scores
      );


    const topSkills =
      Object.entries(
        normalised
      )
        .sort(
          function (a, b) {
            return b[1] - a[1];
          }
        )
        .slice(0, 5);


    const matches =
      getCareerMatches(
        scores
      );


    const style =
      getProfessionalStyle(
        scores
      );


    const growth =
      getGrowthAreas(
        normalised
      );


    const plan =
      createActionPlan(
        matches,
        normalised
      );


    const profileSummary =
      document.getElementById(
        "profileSummary"
      );


    if (profileSummary) {

      profileSummary.textContent =
        `Your answers show a strong combination of ${skillNames[topSkills[0][0]].toLowerCase()}, ` +
        `${skillNames[topSkills[1][0]].toLowerCase()} and ${skillNames[topSkills[2][0]].toLowerCase()}. ` +
        "These strengths can transfer across several roles and industries.";

    }


    const skillsResults =
      document.getElementById(
        "skillsResults"
      );


    if (skillsResults) {

      skillsResults.innerHTML =
        topSkills
          .map(
            function ([skill, value]) {

              return `
                <div class="skill-row">

                  <div class="skill-copy">

                    <strong>
                      ${skillNames[skill]}
                    </strong>

                    <span>
                      ${value}%
                    </span>

                  </div>

                  <div
                    class="skill-track"
                    aria-label="${skillNames[skill]} ${value} percent"
                  >

                    <span
                      style="width:${value}%"
                    ></span>

                  </div>

                </div>
              `;

            }
          )
          .join("");

    }


    const styleTitle =
      document.getElementById(
        "styleTitle"
      );


    const styleDescription =
      document.getElementById(
        "styleDescription"
      );


    if (styleTitle) {
      styleTitle.textContent =
        style.title;
    }


    if (styleDescription) {
      styleDescription.textContent =
        style.description;
    }


    const growthList =
      document.getElementById(
        "growthList"
      );


    if (growthList) {

      growthList.innerHTML =
        growth
          .map(
            function (item) {
              return `<li>${item}</li>`;
            }
          )
          .join("");

    }


    const careerMatches =
      document.getElementById(
        "careerMatches"
      );


    if (careerMatches) {

      careerMatches.innerHTML =
        matches
          .map(
            function (career) {

              return `
                <article class="match-card">

                  <span class="match-score">
                    ${career.match}% match
                  </span>

                  <h3>
                    ${career.title}
                  </h3>

                  <p>
                    ${career.reason}
                  </p>

                </article>
              `;

            }
          )
          .join("");

    }


    const actionPlan =
      document.getElementById(
        "actionPlan"
      );


    if (actionPlan) {

      actionPlan.innerHTML =
        plan
          .map(
            function (item, index) {

              return `
                <article class="plan-card">

                  <span class="plan-number">
                    ${index + 1}
                  </span>

                  <h3>
                    ${item.title}
                  </h3>

                  <p>
                    ${item.text}
                  </p>

                </article>
              `;

            }
          )
          .join("");

    }
  }


  /* ============================================
     SHOW CAREER RESULTS
     ============================================ */

  function showResults() {

    if (
      !assessmentPanel ||
      !analysisPanel ||
      !resultsPanel
    ) {
      return;
    }


    assessmentPanel.hidden = true;
    analysisPanel.hidden = false;


    window.setTimeout(
      function () {

        renderResults();

        analysisPanel.hidden = true;
        resultsPanel.hidden = false;

        resultsPanel.focus();

      },
      1700
    );
  }


  /* ============================================
     CAREER REFLECTION EVENTS
     ============================================ */

  if (startButton) {

    startButton.addEventListener(
      "click",
      function () {

        workspace.hidden = false;

        renderQuestion();

        workspace.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }
    );

  }


  if (nextButton) {

    nextButton.addEventListener(
      "click",
      function () {

        if (
          state.answers[state.current] ===
          null
        ) {

          if (formMessage) {
            formMessage.textContent =
              "Please choose one answer before continuing.";
          }


          const firstInput =
            questionContainer
              ? questionContainer.querySelector(
                  'input[type="radio"]'
                )
              : null;


          if (firstInput) {
            firstInput.focus();
          }


          return;
        }


        if (
          state.current <
          questions.length - 1
        ) {

          state.current += 1;

          renderQuestion();


          const heading =
            questionContainer
              ? questionContainer.querySelector(
                  "h3"
                )
              : null;


          if (heading) {
            heading.focus();
          }

        } else {

          showResults();

        }

      }
    );

  }


  if (backButton) {

    backButton.addEventListener(
      "click",
      function () {

        if (state.current > 0) {

          state.current -= 1;

          renderQuestion();


          const heading =
            questionContainer
              ? questionContainer.querySelector(
                  "h3"
                )
              : null;


          if (heading) {
            heading.focus();
          }

        }

      }
    );

  }


  if (restartButton) {

    restartButton.addEventListener(
      "click",
      function () {

        state.current = 0;

        state.answers =
          new Array(
            questions.length
          ).fill(null);

        state.scores = {};


        if (resultsPanel) {
          resultsPanel.hidden = true;
        }


        if (assessmentPanel) {
          assessmentPanel.hidden = false;
        }


        renderQuestion();


        workspace.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }
    );

  }


  /* ============================================
     CV TEXT NORMALISATION
     ============================================ */

  function normaliseCvText(text) {

    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(
        /[\u0300-\u036f]/g,
        ""
      )
      .replace(
        /[^\w\s.+#-]/g,
        " "
      )
      .replace(
        /\s+/g,
        " "
      )
      .trim();

  }


  /* ============================================
     DETECT CV SKILLS
     ============================================ */

  function detectCvSkills(text) {

    const normalisedText =
      normaliseCvText(text);


    return Object.entries(
      cvSkillDictionary
    )
      .filter(
        function ([, keywords]) {

          return keywords.some(
            function (keyword) {

              return normalisedText.includes(
                normaliseCvText(
                  keyword
                )
              );

            }
          );

        }
      )
      .map(
        function ([skill]) {
          return skill;
        }
      );
  }


  /* ============================================
     CALCULATE CV MATCHES
     ============================================ */

  function calculateCvOpportunityMatches(
    userSkills
  ) {

    return cvOpportunities
      .map(
        function (opportunity) {

          const matchedSkills =
            opportunity.skills.filter(
              function (skill) {

                return userSkills.includes(
                  skill
                );

              }
            );


          const missingSkills =
            opportunity.skills.filter(
              function (skill) {

                return !userSkills.includes(
                  skill
                );

              }
            );


          const score =
            Math.round(
              (
                matchedSkills.length /
                opportunity.skills.length
              ) *
                100
            );


          return {
            ...opportunity,
            score,
            matchedSkills,
            missingSkills
          };

        }
      )
      .sort(
        function (a, b) {
          return b.score - a.score;
        }
      );
  }


  /* ============================================
     RENDER CV RESULTS
     ============================================ */

  function renderCvResults(
    skills,
    opportunities
  ) {

    if (
      !detectedSkills ||
      !cvOpportunityMatches
    ) {
      return;
    }


    const summary =
      document.getElementById(
        "cvResultsSummary"
      );


    const topMatches =
      opportunities.slice(0, 3);


    if (summary) {

      summary.textContent =
        `${skills.length} ${
          skills.length === 1
            ? "skill"
            : "skills"
        } identified from your CV.`;

    }


    detectedSkills.innerHTML =
      skills
        .map(
          function (skill) {

            return `
              <span class="cvx-skill">
                ${skill}
              </span>
            `;

          }
        )
        .join("");


    cvOpportunityMatches.innerHTML =
      topMatches
        .map(
          function (opportunity) {

            const matched =
              opportunity.matchedSkills.length
                ? opportunity.matchedSkills
                    .slice(0, 4)
                    .map(
                      function (skill) {

                        return `
                          <span class="cvx-tag cvx-tag-good">
                            ${skill}
                          </span>
                        `;

                      }
                    )
                    .join("")
                : `
                    <span class="cvx-tag cvx-tag-grow">
                      No direct match
                    </span>
                  `;


            const missing =
              opportunity.missingSkills.length
                ? opportunity.missingSkills
                    .slice(0, 3)
                    .map(
                      function (skill) {

                        return `
                          <span class="cvx-tag cvx-tag-grow">
                            ${skill}
                          </span>
                        `;

                      }
                    )
                    .join("")
                : `
                    <span class="cvx-tag cvx-tag-good">
                      Strong alignment
                    </span>
                  `;


            return `
              <article class="cvx-match-card">

                <div class="cvx-score">

                  <strong>
                    ${opportunity.score}%
                  </strong>

                  <span>
                    match
                  </span>

                </div>


                <div class="cvx-role">

                  <h3>
                    ${opportunity.title}
                  </h3>

                  <span class="cvx-company">
                    ${opportunity.company}
                  </span>

                  <p>
                    ${opportunity.description}
                  </p>

                </div>


                <div class="cvx-group">

                  <strong>
                    Skills you already bring
                  </strong>

                  <div class="cvx-tags">
                    ${matched}
                  </div>

                </div>


                <div class="cvx-group">

                  <strong>
                    Skills to strengthen
                  </strong>

                  <div class="cvx-tags">
                    ${missing}
                  </div>

                </div>


                

              </article>
            `;

          }
        )
        .join("");
  }


  /* ============================================
     ANALYSE CV
     ============================================ */

  function analyseCv() {

    if (
      !cvText ||
      !cvMessage ||
      !cvResults ||
      !cvLoader
    ) {
      return;
    }


    const text =
      cvText.value.trim();


    cvMessage.textContent = "";


    if (text.length < 40) {

      cvMessage.textContent =
        "Please upload your CV or paste more CV content.";

      return;
    }


    cvLoader.hidden = false;
    cvResults.hidden = true;


    if (analyseCvButton) {
      analyseCvButton.disabled = true;
    }


    window.setTimeout(
      function () {

        const skills =
          detectCvSkills(text);


        cvLoader.hidden = true;


        if (analyseCvButton) {
          analyseCvButton.disabled = false;
        }


        if (!skills.length) {

          cvMessage.textContent =
            "We could not identify enough skills. Add more information about your experience, tools and responsibilities.";

          return;
        }


        const opportunities =
          calculateCvOpportunityMatches(
            skills
          );


        renderCvResults(
          skills,
          opportunities
        );


        cvResults.hidden = false;


        cvResults.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      },
      900
    );
  }


  /* ============================================
     RESET CV
     ============================================ */

  function resetCvMatcher() {

    if (cvFile) {
      cvFile.value = "";
    }


    if (cvText) {
      cvText.value = "";
    }


    if (cvFileName) {
      cvFileName.textContent =
        "No file selected";
    }


    if (cvMessage) {
      cvMessage.textContent =
        "CV removed.";
    }


    if (cvLoader) {
      cvLoader.hidden = true;
    }


    if (cvResults) {
      cvResults.hidden = true;
    }


    if (detectedSkills) {
      detectedSkills.innerHTML = "";
    }


    if (cvOpportunityMatches) {
      cvOpportunityMatches.innerHTML =
        "";
    }


    if (removeCvButton) {
      removeCvButton.hidden = true;
    }


    if (analyseCvButton) {
      analyseCvButton.disabled = false;
    }
  }


  /* ============================================
     REMOVE CV
     ============================================ */

  if (removeCvButton) {

    removeCvButton.addEventListener(
      "click",
      resetCvMatcher
    );

  }


  /* ============================================
     ANALYSE BUTTON
     ============================================ */

  if (analyseCvButton) {

    analyseCvButton.addEventListener(
      "click",
      function () {

        if (
          !cvText ||
          cvText.value.trim().length <
            40
        ) {

          if (cvFile) {

            cvFile.click();

          } else if (cvMessage) {

            cvMessage.textContent =
              "Please upload your CV or paste your CV content.";

          }


          return;
        }


        analyseCv();

      }
    );

  }


  /* ============================================
     EXAMPLE CV
     ============================================ */

  if (exampleCvButton) {

    exampleCvButton.addEventListener(
      "click",
      function () {

        if (!cvText) return;


        if (cvFile) {
          cvFile.value = "";
        }


        if (cvFileName) {
          cvFileName.textContent =
            "Example CV";
        }


        if (removeCvButton) {
          removeCvButton.hidden = false;
        }


        cvText.value = `
          UX and UI Designer with experience creating responsive
          and accessible digital products.

          Skilled in Figma, user research, wireframing,
          prototyping and usability testing.

          Experience with HTML, CSS, JavaScript, Git and GitHub.

          Created accessible interfaces following WCAG principles
          and worked with reusable design systems.
        `;


        if (cvMessage) {
          cvMessage.textContent = "";
        }


        analyseCv();

      }
    );

  }


  /* ============================================
     CV FILE UPLOAD
     ============================================ */

  if (cvFile) {

    cvFile.addEventListener(
      "change",
      async function () {

        const file =
          cvFile.files[0];


        if (!file) return;


        if (cvFileName) {
          cvFileName.textContent =
            file.name;
        }


        if (removeCvButton) {
          removeCvButton.hidden =
            false;
        }


        if (cvMessage) {
          cvMessage.textContent = "";
        }


        /* TXT */

        if (
          file.type ===
            "text/plain" ||
          file.name
            .toLowerCase()
            .endsWith(".txt")
        ) {

          cvText.value =
            await file.text();


          if (
            cvText.value.trim().length >=
            40
          ) {

            analyseCv();

          }


          return;
        }


        /* PDF */

        if (
          file.type ===
            "application/pdf" ||
          file.name
            .toLowerCase()
            .endsWith(".pdf")
        ) {

          if (
            typeof window.pdfjsLib ===
            "undefined"
          ) {

            if (cvMessage) {
              cvMessage.textContent =
                "PDF reader could not be loaded. Please refresh the page and try again.";
            }


            return;
          }


          try {

            if (cvMessage) {
              cvMessage.textContent =
                "Reading your PDF...";
            }


            const arrayBuffer =
              await file.arrayBuffer();


            const pdf =
              await window.pdfjsLib
                .getDocument({
                  data: arrayBuffer
                })
                .promise;


            const pages = [];


            for (
              let pageNumber = 1;
              pageNumber <= pdf.numPages;
              pageNumber += 1
            ) {

              const page =
                await pdf.getPage(
                  pageNumber
                );


              const content =
                await page.getTextContent();


              const pageText =
                content.items
                  .map(
                    function (item) {
                      return item.str;
                    }
                  )
                  .join(" ");


              pages.push(
                pageText
              );
            }


            cvText.value =
              pages
                .join("\n")
                .replace(
                  /\s+/g,
                  " "
                )
                .trim();


            if (
              cvText.value.length < 40
            ) {

              if (cvMessage) {
                cvMessage.textContent =
                  "We could not read enough text from this PDF. Try another PDF.";
              }


              return;
            }


            if (cvMessage) {
              cvMessage.textContent =
                "PDF ready. Analysing your CV...";
            }


            analyseCv();

          } catch (error) {

            if (cvMessage) {
              cvMessage.textContent =
                "We could not read this PDF. Try another PDF.";
            }

          }


          return;
        }


        if (cvMessage) {
          cvMessage.textContent =
            "Please upload a PDF or TXT file.";
        }

      }
    );

  }

})();