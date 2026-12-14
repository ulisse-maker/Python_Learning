(() => {
  "use strict";
  const app = document.getElementById("cn2");
  const find = (selector) => app.querySelector(selector);
  const findAll = (selector) => [...app.querySelectorAll(selector)];
  const STORAGE_KEY = "codenext-standalone-v1";
  const predict = (question, code, opts, answer, hints, explain) => ({
    question,
    code,
    opts,
    answer,
    hints,
    explain,
  });
  const write = (question, starter, solution, hints) => ({
    question,
    code: starter,
    starter,
    solution,
    hints,
  });
  const lessons = [
    {
      title: "Variables & assignment",
      concept:
        "A variable is a name that refers to a value. Assigning a new value to one name does not automatically change another name.",
      steps: [
        ["x = 5", "x", "5", "Assign the integer 5 to x."],
        ["y = x", "y", "5", "The name y now also refers to the integer 5."],
        ["x = 10", "x: 10", "y: 5", "Reassign x. The value referred to by y remains 5."],
      ],
      ex: [
        predict(
          "Predict what the program prints.",
          "x = 5\ny = x\nx = 10\nprint(y)",
          ["10", "5", "15", "An error"],
          1,
          ["Follow each assignment separately.", "Changing x does not change y."],
          "y still refers to 5.",
        ),
        write(
          "Assign 17 to a variable called age, then print age.",
          "age = \nprint(age)",
          "age = 17\nprint(age)",
          ["Assignment uses a single equals sign.", "Put 17 on the right-hand side of age =."],
        ),
        write(
          "Repair the incorrect assignment.",
          "12 = score\nprint(score)",
          "score = 12\nprint(score)",
          ["The left side must be a variable name.", "Move score to the left of =."],
        ),
      ],
    },
    {
      title: "Data types",
      concept:
        "Different types represent different kinds of information. Python distinguishes integers, floating-point numbers, strings and Boolean values.",
      steps: [
        ['value = "42"', '"42"', "str", "Quotes make 42 text: a string."],
        ['value = int("42")', '"42" → 42', "int", "int converts a suitable string to an integer."],
        [
          "value = 42.5",
          "42.5",
          "float",
          "A decimal value is a float. True and False are Boolean values.",
        ],
      ],
      ex: [
        predict(
          "What does this program print?",
          'print(type("42").__name__)',
          ["int", "float", "str", "bool"],
          2,
          ["Look for quotation marks.", "A quoted value is text, even if it contains digits."],
          '"42" is a string, so its type name is str.',
        ),
        write(
          'Convert "42" to an integer called number, then print number.',
          "number = \nprint(number)",
          'number = int("42")\nprint(number)',
          ["Use int() to convert text to an integer.", 'Place "42" inside int(...).'],
        ),
        write(
          "Fix the type error so the output is 18.",
          'age = "17"\nprint(age + 1)',
          'age = "17"\nprint(int(age) + 1)',
          ["You cannot add a string and an integer.", "Convert age with int(age) before adding 1."],
        ),
      ],
    },
    {
      title: "Operators",
      concept:
        "Arithmetic operators transform values. Python evaluates multiplication before addition. Parentheses let you explicitly control the order.",
      steps: [
        ["2 + 3 * 4", "3 × 4", "12", "Multiplication is evaluated first."],
        ["2 + 12", "2 + 12", "14", "Then add 2 to the product."],
        ["(2 + 3) * 4", "5 × 4", "20", "Parentheses make the addition happen first."],
      ],
      ex: [
        predict(
          "Predict the output using operator precedence.",
          "print(2 + 3 * 4)",
          ["20", "14", "24", "9"],
          1,
          ["Multiplication happens before addition.", "First calculate 3 * 4."],
          "3 × 4 is 12; adding 2 gives 14.",
        ),
        write(
          "Store the remainder of 17 divided by 5 in remainder, then print it.",
          "remainder = \nprint(remainder)",
          "remainder = 17 % 5\nprint(remainder)",
          ["The modulo operator gives the remainder.", "Use the % operator between 17 and 5."],
        ),
        write(
          "Fix the calculation so the average is 15.",
          "average = 10 + 20 / 2\nprint(average)",
          "average = (10 + 20) / 2\nprint(average)",
          ["The sum must happen before division.", "Wrap 10 + 20 in parentheses."],
        ),
      ],
    },
    {
      title: "Boolean logic",
      concept:
        "Comparisons produce True or False. Combine them with and, or and not to describe a rule precisely.",
      steps: [
        ["age = 17", "age >= 18", "False", "17 is less than 18, so this comparison is False."],
        [
          "has_permission = True",
          "False or True",
          "True",
          "or is True when at least one condition is True.",
        ],
        [
          "age >= 18 and has_permission",
          "False and True",
          "False",
          "and requires both conditions to be True.",
        ],
      ],
      ex: [
        predict(
          "What Boolean value is printed?",
          "age = 17\nhas_permission = True\nprint(age >= 18 or has_permission)",
          ["True", "False", "17", "An error"],
          0,
          ["Only one side of or needs to be True.", "has_permission is True."],
          "False or True evaluates to True.",
        ),
        write(
          "Set is_adult by comparing age to 18, then print is_adult.",
          "age = 20\nis_adult = \nprint(is_adult)",
          "age = 20\nis_adult = age >= 18\nprint(is_adult)",
          ["Include 18 as an adult age.", "Use >= to mean greater than or equal to."],
        ),
        write(
          "Fix the comparison so the program prints True.",
          "score = 10\nprint(score = 10)",
          "score = 10\nprint(score == 10)",
          [
            "Assignment and comparison use different operators.",
            "Use == to compare score with 10.",
          ],
        ),
      ],
    },
  ];
  const ai = [
    {
      type: "01 · Specify requirements",
      question: "Which prompt gives an AI a testable task?",
      code: "Goal: a function that calculates a remaining budget.",
      opts: [
        "Write an amazing budget app.",
        "Write a Python function balance(income, expenses) returning income minus expenses. Accept non-negative numbers; reject negative inputs. Include tests for a surplus, a deficit and zero balance.",
        "Make this code smarter.",
      ],
      answer: 1,
      explain: "A precise prompt states inputs, expected behaviour, constraints and test cases.",
    },
    {
      type: "02 · Review generated code",
      question: "The AI says this calculates an average. What must be fixed?",
      code: "def average(values):\n    return sum(values) / (len(values) - 1)",
      opts: [
        "Accept it: the AI explained it confidently.",
        "Divide by len(values) and explicitly decide how to handle an empty list.",
        "Rename values to numbers; the calculation is correct.",
      ],
      answer: 1,
      explain:
        "The denominator is wrong. A one-item list also causes division by zero. Define the empty-list behaviour and test it.",
    },
    {
      type: "03 · Test edge cases",
      question: "Which test exposes the boundary bug?",
      code: "def can_enter(age):\n    return age > 18\n\n# Requirement: admit people aged 18 or older.",
      opts: ["age = 25, expected True", "age = 10, expected False", "age = 18, expected True"],
      answer: 2,
      explain:
        "The boundary at 18 fails. The correct comparison is age >= 18. Test below, at and above the threshold.",
    },
  ];
  const freshState = () => ({
    done: {},
    drafts: {},
    hints: {},
    ai: {},
    budget: { income: "100", expense: "65" },
    module: 0,
    exercise: 0,
    aiIndex: 0,
    page: "home",
  });
  let state = freshState();
  let storage = true;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.version === 1) {
      for (const k of ["done", "drafts", "hints", "ai", "budget"])
        if (saved[k] && typeof saved[k] === "object" && !Array.isArray(saved[k]))
          state[k] = saved[k];
      for (const k of ["module", "exercise", "aiIndex"])
        if (Number.isInteger(saved[k])) state[k] = saved[k];
      if (["home", "learn", "lab", "ai", "progress"].includes(saved.page)) state.page = saved.page;
    }
  } catch (e) {
    storage = false;
  }
  state.module = Math.max(0, Math.min(3, state.module));
  state.exercise = Math.max(0, Math.min(2, state.exercise));
  state.aiIndex = Math.max(0, Math.min(2, state.aiIndex));
  let step = 0;
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, version: 1 }));
      storage = true;
    } catch (e) {
      storage = false;
    }
    find("#savestatus").textContent = storage
      ? "Saved on this device · Your code, hints, results and budget inputs are remembered."
      : "Saving unavailable · You can still use the whole prototype; changes will last only for this open page.";
  }
  const exerciseKey = () => `${state.module}-${state.exercise}`;
  const currentExercise = () => lessons[state.module].ex[state.exercise];
  function esc(s) {
    return String(s).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  }
  function page(name) {
    state.page = name;
    findAll("[data-view]").forEach((el) => (el.hidden = el.dataset.view !== name));
    findAll("[data-page]").forEach((el) => {
      el.classList.toggle("active", el.dataset.page === name);
      if (el.dataset.page === name) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
    metrics();
    save();
  }
  function metrics() {
    const ids = lessons.flatMap((l, m) => l.ex.map((_, e) => `${m}-${e}`));
    const completed = ids.filter((k) => state.done[k]),
      n = completed.length,
      pct = Math.round((n / 12) * 100),
      ind = completed.filter((k) => state.done[k].independent).length;
    find("#cn2header").textContent = `${n} of 12 exercises completed`;
    find("#cn2homepct").textContent = pct + "%";
    find("#cn2homebar").style.width = pct + "%";
    find("#cn2homecount").textContent = `${n} of 12 exercises completed`;
    let next = ids.find((k) => !state.done[k]);
    find("#cn2nexttitle").textContent = next
      ? lessons[Number(next[0])].title
      : "Foundations complete";
    find("#cn2continue").textContent = n ? "Continue learning →" : "Start learning →";
    find("#cn2metrics").innerHTML = [
      ["Foundations", `${n} / 12`],
      ["Without hints", ind],
      ["With hints", n - ind],
      ["AI challenges", `${[0, 1, 2].filter((k) => state.ai[k]).length} / 3`],
    ]
      .map(
        ([label, value]) =>
          `<div class="panel"><div class="eyebrow">${label}</div><div class="metric">${value}</div></div>`,
      )
      .join("");
    find("#cn2mastery").innerHTML =
      lessons
        .map((l, m) => {
          let count = l.ex.filter((_, e) => state.done[`${m}-${e}`]).length;
          return [
            `<div class="masterrow">`,
            `<strong>${l.title}</strong>`,
            `<span class="count">${count} / 3</span>`,
            `<div class="bar" role="progressbar" aria-label="${l.title}" aria-valuenow="${count}" aria-valuemin="0" aria-valuemax="3">`,
            `<div class="fill" style="width:${(count / 3) * 100}%"></div>`,
            `</div>`,
            `</div>`,
          ].join("");
        })
        .join("") +
      '<p class="muted">Completion reflects these prototype checks, not verified Python proficiency. “Without hints” means no built-in hint was opened before the first correct answer; it does not measure outside assistance.</p>';
  }
  function diagram() {
    let s = lessons[state.module].steps[step];
    const nameLabel = state.module === 0 ? "NAME" : "EXPRESSION / VALUE";
    const valueLabel = state.module === 1 ? "TYPE" : "RESULT / VALUE";
    find("#cn2visual").innerHTML = [
      `<text x="160" y="22" fill="var(--viz-text)" text-anchor="middle" font-family="monospace" font-size="13">${esc(s[0])}</text>`,
      `<rect x="8" y="45" width="132" height="66" rx="9" fill="var(--viz-panel)" stroke="var(--viz-border)"/>`,
      `<rect x="180" y="45" width="132" height="66" rx="9" fill="var(--viz-accent-bg)" stroke="var(--viz-accent)"/>`,
      `<path d="M142 78H176L170 72M176 78L170 84" fill="none" stroke="var(--viz-accent)"/>`,
      `<g fill="var(--viz-text)" text-anchor="middle" font-size="14">`,
      `<text x="74" y="83">${esc(s[1])}</text>`,
      `<text x="246" y="83">${esc(s[2])}</text>`,
      `</g>`,
      `<g fill="var(--viz-muted)" text-anchor="middle" font-size="10">`,
      `<text x="74" y="132">${nameLabel}</text>`,
      `<text x="246" y="132">${valueLabel}</text>`,
      `</g>`,
    ].join("");
    find("#cn2visual").setAttribute("aria-label", s.join(". "));
    find("#cn2steptext").textContent = s[3];
    find("#cn2stepcount").textContent = `Step ${step + 1} of 3`;
    find("#cn2prevstep").disabled = step === 0;
    find("#cn2nextstep").disabled = step === 2;
  }
  function lesson() {
    let l = lessons[state.module];
    find("#cn2lessonname").textContent = l.title;
    find("#cn2concept").textContent = l.concept;
    find("#cn2lessonnumber").textContent = `MODULE 0${state.module + 1}`;
    findAll("[data-module]").forEach((b) =>
      b.classList.toggle("active", Number(b.dataset.module) === state.module),
    );
    diagram();
    exercise();
  }
  function mark() {
    if (!state.done[exerciseKey()])
      state.done[exerciseKey()] = { independent: !(state.hints[exerciseKey()] > 0) };
    find("#cn2exstatus").textContent = "Completed";
    metrics();
    save();
  }
  function exercise() {
    let e = currentExercise();
    findAll("[data-ex]").forEach((b) =>
      b.classList.toggle("active", Number(b.dataset.ex) === state.exercise),
    );
    find("#cn2extype").textContent = ["PREDICT THE OUTPUT", "WRITE CODE", "DEBUG CODE"][
      state.exercise
    ];
    find("#cn2question").textContent = e.question;
    find("#cn2questioncode").textContent = e.code;
    find("#cn2exstatus").textContent = state.done[exerciseKey()] ? "Completed" : "Not completed";
    find("#cn2feedback").textContent = "";
    find("#cn2answers").replaceChildren();
    find("#cn2editorwrap").hidden = !!e.opts;
    find("#cn2editor").value =
      typeof state.drafts[exerciseKey()] === "string"
        ? state.drafts[exerciseKey()]
        : e.starter || "";
    if (e.opts)
      e.opts.forEach((label, index) => {
        let b = document.createElement("button");
        b.textContent = label;
        b.onclick = () => {
          findAll("#cn2answers button").forEach((x) => x.classList.remove("correct", "wrong"));
          b.classList.add(index === e.answer ? "correct" : "wrong");
          find("#cn2feedback").textContent =
            index === e.answer
              ? "Correct. " + e.explain
              : "Not yet. Trace the values and try again.";
          if (index === e.answer) mark();
        };
        find("#cn2answers").append(b);
      });
    find("#cn2next").textContent =
      state.module === 3 && state.exercise === 2 ? "View progress →" : "Next exercise →";
    showHints();
    save();
  }
  function showHints() {
    let n = Math.min(2, Number(state.hints[exerciseKey()]) || 0);
    find("#cn2hint").textContent = n < 2 ? `Get a hint (${n}/2 used)` : "Both hints shown";
    find("#cn2hint").disabled = n === 2;
    let old = find("#cn2feedback .hinttext");
    if (old) old.remove();
    if (n) {
      let p = document.createElement("p");
      p.className = "hinttext";
      p.textContent = currentExercise().hints.slice(0, n).join(" ");
      find("#cn2feedback").append(p);
    }
  }
  function normalize(code) {
    return code
      .split("\n")
      .map((line) => {
        let out = "",
          quote = null;
        for (let i = 0; i < line.length; i++) {
          let c = line[i];
          if (quote) {
            if (c === "\\") {
              out += c + (line[++i] || "");
              continue;
            }
            if (c === quote) {
              quote = null;
              out += '"';
            } else out += c;
          } else if (c === '"' || c === "'") {
            quote = c;
            out += '"';
          } else if (c === "#") break;
          else if (!/\s/.test(c)) out += c;
        }
        return out;
      })
      .filter(Boolean)
      .join("\n");
  }
  find("#cn2check").onclick = () => {
    let e = currentExercise(),
      s = normalize(find("#cn2editor").value),
      acceptable = [e.solution];
    if (state.module === 1 && state.exercise === 2)
      acceptable.push('age = int("17")\nprint(age + 1)', "age = 17\nprint(age + 1)");
    let ok = acceptable.some((a) => s === normalize(a));
    find("#cn2feedback").textContent = ok
      ? "Expected structure matched. This check does not run Python."
      : "This does not match the expected structure yet. Follow the requested variable names and statements. Other valid Python solutions may not be recognised.";
    if (ok) mark();
    showHints();
  };
  find("#cn2editor").oninput = () => {
    state.drafts[exerciseKey()] = find("#cn2editor").value;
    save();
  };
  find("#cn2clearcode").onclick = () => {
    state.drafts[exerciseKey()] = currentExercise().starter;
    exercise();
  };
  find("#cn2hint").onclick = () => {
    state.hints[exerciseKey()] = Math.min(2, (Number(state.hints[exerciseKey()]) || 0) + 1);
    showHints();
    save();
  };
  find("#cn2next").onclick = () => {
    if (state.exercise < 2) state.exercise++;
    else if (state.module < 3) {
      state.module++;
      state.exercise = 0;
      step = 0;
    } else return page("progress");
    lesson();
  };
  find("#cn2prevstep").onclick = () => {
    step = Math.max(0, step - 1);
    diagram();
  };
  find("#cn2nextstep").onclick = () => {
    step = Math.min(2, step + 1);
    diagram();
  };
  findAll("[data-page]").forEach((b) => (b.onclick = () => page(b.dataset.page)));
  findAll("[data-module]").forEach(
    (b) =>
      (b.onclick = () => {
        state.module = Number(b.dataset.module);
        state.exercise = 0;
        step = 0;
        lesson();
      }),
  );
  findAll("[data-ex]").forEach(
    (b) =>
      (b.onclick = () => {
        state.exercise = Number(b.dataset.ex);
        exercise();
      }),
  );
  function resume() {
    let missing = lessons
      .flatMap((l, m) => l.ex.map((e, i) => [m, i]))
      .find(([m, e]) => !state.done[`${m}-${e}`]);
    if (missing) [state.module, state.exercise] = missing;
    step = 0;
    lesson();
    page("learn");
  }
  find("#cn2continue").onclick = resume;
  find("#cn2resume").onclick = resume;
  find("#cn2explore").onclick = () => page("ai");
  const stages = [
    "Available now: four Python foundation modules, each with prediction, writing and debugging exercises. Start with variables, then data types, operators and Boolean logic.",
    "Planned curriculum: conditions, loops, functions, algorithms and systematic testing. These lessons are not implemented in this prototype.",
    "Preview available: three prepared challenges on specifying requirements, reviewing generated code and testing edge cases.",
    "Planned curriculum: architecture, version control, AI agents and deployment. These lessons are not implemented in this prototype.",
  ];
  findAll("[data-stage]").forEach(
    (b) =>
      (b.onclick = () => {
        findAll("[data-stage]").forEach((x) => x.classList.toggle("active", x === b));
        find("#cn2stagedetail").textContent = stages[Number(b.dataset.stage)];
      }),
  );
  find("#cn2stagedetail").textContent = stages[0];
  function budget() {
    let income = find("#cn2income"),
      expense = find("#cn2expense");
    state.budget = { income: income.value, expense: expense.value };
    const valid = [income, expense].every(
      (el) => el.value.trim() !== "" && el.checkValidity() && Number.isFinite(el.valueAsNumber),
    );
    if (!valid) {
      find("#cn2budgetout").textContent =
        "Enter both amounts from £0 to £1,000,000, with at most two decimal places.";
      find("#cn2budgetcode").textContent = "# Waiting for valid inputs";
      ["di", "de", "db", "dt"].forEach((x) => (find("#cn2" + x).textContent = "—"));
      save();
      return;
    }
    let i = Math.round(income.valueAsNumber * 100),
      e = Math.round(expense.valueAsNumber * 100),
      b = (i - e) / 100,
      truth = b >= 0 ? "True" : "False";
    find("#cn2di").textContent = (i / 100).toFixed(2);
    find("#cn2de").textContent = (e / 100).toFixed(2);
    find("#cn2db").textContent = b.toFixed(2);
    find("#cn2dt").textContent = truth;
    find("#cn2budgetcode").textContent =
      `income = ${i / 100}\nexpenses = ${e / 100}\nbalance = round(income - expenses, 2)\nprint(f"Balance: £{balance:.2f}")\nprint(balance >= 0)`;
    find("#cn2budgetout").textContent = `Balance: £${b.toFixed(2)}\n${truth}`;
    save();
  }
  find("#cn2income").value = state.budget.income ?? "100";
  find("#cn2expense").value = state.budget.expense ?? "65";
  find("#cn2income").oninput = budget;
  find("#cn2expense").oninput = budget;
  [
    "The subtraction is reversed: use income - expenses.",
    "The print function cannot print numbers.",
    "The variable names must be shorter.",
  ].forEach((label, i) => {
    let b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => {
      find("#cn2labfeedback").textContent =
        i === 0
          ? "Correct. Income minus expenses gives £35; the reversed subtraction gives -£35."
          : "Try again. Trace the subtraction with income = 100 and expenses = 65.";
    };
    find("#cn2laboptions").append(b);
  });
  function aiRender() {
    let a = ai[state.aiIndex];
    find("#cn2aitype").textContent = a.type;
    find("#cn2ainum").textContent =
      `${state.aiIndex + 1} / 3${state.ai[state.aiIndex] ? " · Completed" : ""}`;
    find("#cn2aiquestion").textContent = a.question;
    find("#cn2aicode").textContent = a.code;
    find("#cn2aifeedback").textContent = "";
    find("#cn2aianswers").replaceChildren();
    a.opts.forEach((label, i) => {
      let b = document.createElement("button");
      b.textContent = label;
      b.onclick = () => {
        findAll("#cn2aianswers button").forEach((x) => x.classList.remove("correct", "wrong"));
        b.classList.add(i === a.answer ? "correct" : "wrong");
        find("#cn2aifeedback").textContent =
          i === a.answer
            ? "Correct. " + a.explain
            : "Try again. " +
              (state.aiIndex === 0
                ? "Look for clear constraints and tests."
                : state.aiIndex === 1
                  ? "Consider one-item and empty lists."
                  : "Check the exact admission threshold.");
        if (i === a.answer) {
          state.ai[state.aiIndex] = true;
          find("#cn2ainum").textContent = `${state.aiIndex + 1} / 3 · Completed`;
          metrics();
          save();
        }
      };
      find("#cn2aianswers").append(b);
    });
    find("#cn2ainext").textContent =
      state.aiIndex === 2 ? "Review first challenge →" : "Next challenge →";
    save();
  }
  find("#cn2ainext").onclick = () => {
    state.aiIndex = (state.aiIndex + 1) % 3;
    aiRender();
  };
  find("#cn2reset").onclick = () => {
    if (
      !confirm(
        "Clear all saved CodeNext results, code drafts, hints and budget inputs on this device?",
      )
    )
      return;
    state = freshState();
    step = 0;
    find("#cn2income").value = "100";
    find("#cn2expense").value = "65";
    find("#cn2labfeedback").textContent = "";
    lesson();
    aiRender();
    budget();
    page("home");
  };
  lesson();
  aiRender();
  budget();
  page(state.page);
})();
