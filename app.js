const QUESTIONS = [
  {
    cat: 1, level: "Senior",
    q: "How would you build a QA strategy from scratch for a fast-scaling fintech startup?",
    hint: "Think about risk-based testing, shift-left, automation pyramid, and compliance needs like PCI-DSS.",
    model: "Start by understanding the business risk profile and compliance landscape (PCI-DSS, RBI guidelines). Define a testing pyramid — 70% unit, 20% integration, 10% E2E. Establish a shift-left culture by embedding QA in sprint ceremonies. Prioritize automation for regression, focus manual effort on exploratory and UX testing. Define DORA metrics as the success baseline."
  },
  {
    cat: 1, level: "Senior",
    q: "You've inherited a team with 40% flaky tests and low developer trust in the test suite. What's your 30-60-90 day plan?",
    hint: "Quarantine flaky tests first, measure defect escape rate, then rebuild trust iteratively.",
    model: "Day 1–30: Audit and quarantine all flaky tests. Measure baseline metrics — test pass rate, defect escape rate, build failure rate. Day 31–60: Fix top 20% of tests causing 80% of noise. Pair with devs on unit test improvements. Day 61–90: Introduce reliability gates in CI. Present metrics improvement to leadership. Rebuild team morale with visible wins."
  },
  {
    cat: 1, level: "Lead",
    q: "How do you measure QA effectiveness beyond just test coverage numbers?",
    hint: "DORA metrics, defect escape rate, MTTD, MTTR, customer-reported bugs.",
    model: "Coverage is a vanity metric alone. I track defect escape rate (bugs found in prod vs total), MTTD (mean time to detect), MTTR, and DORA metrics — deployment frequency, change failure rate. I also track automation ROI: time saved vs manual effort. Customer-reported bugs is the ultimate lagging indicator of QA effectiveness."
  },
  {
    cat: 1, level: "Director",
    q: "How do you align QA strategy with overall business OKRs?",
    hint: "Map QA metrics to revenue, customer retention, and release velocity OKRs.",
    model: "I map QA outcomes to business OKRs. If the OKR is 'increase release frequency by 2x', my QA KR is 'reduce regression cycle from 3 days to 4 hours via automation'. If it's 'improve customer NPS', my KR is 'reduce production bugs by 50%'. I present QA as a velocity enabler, not a gatekeeper."
  },
  {
    cat: 1, level: "Senior",
    q: "How do you build a quality culture in an organization where QA is seen as a bottleneck?",
    hint: "Shift-left, developer ownership, metrics transparency, QA as enabler framing.",
    model: "First, change the narrative — QA is a shared responsibility, not a gate. Embed QA in every sprint review and planning. Create dashboards showing how quality metrics tie to release velocity. Run workshops with devs on writing testable code. Celebrate when devs catch bugs early. Introduce inner-source test utilities so devs contribute to the framework. Within 2 quarters, quality becomes a team value."
  },
  {
    cat: 2, level: "Senior",
    q: "Explain your approach to building a scalable mobile test automation framework using Appium.",
    hint: "POM, driver factory, parallel execution on BrowserStack/device farm, CI integration.",
    model: "I use a POM-based framework with a DriverFactory that initializes Android/iOS drivers from config. Test data is externalized via JSON/YAML. I use TestNG for parallel execution across device configurations. For CI, Jenkins pipelines trigger nightly runs on BrowserStack. Reporting via Allure. Key design principle: page objects contain zero assertions — only element interactions."
  },
  {
    cat: 2, level: "Senior",
    q: "How do you handle dynamic elements and flakiness in Selenium/Playwright automation?",
    hint: "Explicit waits, retry logic, stable locator strategies, network idle states.",
    model: "Avoid implicit waits entirely — they mask issues. Use explicit waits with ExpectedConditions or Playwright's built-in auto-waiting. For dynamic IDs, prefer data-testid attributes agreed upon with devs. Implement a retry decorator for transient failures. In Playwright, use networkidle or domcontentloaded state. Log every retry to distinguish true failures from flakiness."
  },
  {
    cat: 2, level: "Mid",
    q: "What is the Page Object Model and why is it preferred over raw Selenium scripting?",
    hint: "Separation of concerns, maintainability, reusability.",
    model: "POM separates UI interaction logic from test logic. Each page is a class with locators and action methods. Tests only call page methods, never touch locators directly. Benefits: when UI changes, you update one place. Locators are readable (loginPage.clickLoginButton()). It's testable and extensible. Advanced pattern: Screenplay pattern adds actor-task-interaction layers for even better readability."
  },
  {
    cat: 2, level: "Senior",
    q: "How would you approach cross-browser and cross-device testing at scale?",
    hint: "Risk-based browser matrix, BrowserStack/Sauce Labs, visual regression, CI integration.",
    model: "Define a risk-based browser matrix from analytics data — test on browsers that cover 95% of your users. Use BrowserStack or Sauce Labs for cloud device farms. Integrate visual regression testing (Percy/Applitools) for UI consistency. Run smoke suite on all browsers, full regression on top 2 browsers. Parallelise via CI matrix builds. Track browser-specific bug rates to adjust the matrix quarterly."
  },
  {
    cat: 3, level: "Senior",
    q: "Walk me through how you would test a payment API end-to-end.",
    hint: "Happy paths, boundary values, negative cases, security, idempotency, timeout handling.",
    model: "I test in layers. Functional: happy path, negative (insufficient funds, invalid card, expired token), boundary (max amount, zero amount). Non-functional: latency under load (P95 < 200ms), concurrent transactions. Security: injection via BurpSuite, OAuth token expiry, IDOR checks. Idempotency: duplicate request with same idempotency-key must not double-charge. I use REST Assured + Pact for contract testing with downstream services."
  },
  {
    cat: 3, level: "Senior",
    q: "What is contract testing and when would you use it over integration testing?",
    hint: "Pact, consumer-driven contracts, microservices, independent deployability.",
    model: "Contract testing (via Pact) verifies that a consumer and provider agree on the API contract without needing both services running simultaneously. Use it when services are owned by different teams, you want independent deployments, or integration tests are too slow/expensive. The consumer defines expectations, the provider verifies them. It catches breaking changes at build time, not at deployment."
  },
  {
    cat: 3, level: "Mid",
    q: "How do you validate API response schemas systematically?",
    hint: "JSON Schema validation, REST Assured body matchers, OpenAPI spec.",
    model: "I use JSON Schema validation — define the expected schema and validate every response against it. In REST Assured, use body matching with Hamcrest matchers for field values and types. For OpenAPI-compliant APIs, I validate responses against the spec using tools like Dredd or swagger-validator. This catches schema drift early, especially when developers change field types or add/remove required fields."
  },
  {
    cat: 3, level: "Senior",
    q: "How do you test microservices when you can't run all services locally?",
    hint: "Service virtualisation, contract tests, consumer-driven development, mock servers.",
    model: "Use service virtualisation — tools like WireMock or Hoverfly record real service responses and replay them in test environments. Combine with Pact contract tests so each team owns their interface contract. For integration suites, use a shared staging environment with toggled feature flags. Design test data strategies that don't require cross-service database access. Chaos/fault injection tests (Toxiproxy) verify resilience under dependency failure."
  },
  {
    cat: 4, level: "Senior",
    q: "How would you design a test framework that supports both web and mobile testing with shared components?",
    hint: "Abstract base classes, platform-specific drivers, shared POM, common utilities.",
    model: "Create an abstraction layer: a BasePage class with common wait utilities and element interaction methods. Platform-specific pages extend BasePage but override driver initialization. A DriverFactory reads platform config and returns WebDriver or AppiumDriver. Shared test data, reporting, and CI configs. Test classes are platform-agnostic — they call page methods that work on both platforms via polymorphism."
  },
  {
    cat: 4, level: "Senior",
    q: "Explain BDD with Cucumber — what are its benefits and pitfalls in practice?",
    hint: "Living documentation, business alignment, but maintenance overhead and step definition hell.",
    model: "BDD uses Gherkin (Given/When/Then) to create living documentation stakeholders can read. Benefits: shared language between QA, devs, and product; tests serve as specs. Pitfalls: step definition explosion — too many granular steps become unmaintainable. Scenarios misused for technical variations instead of business scenarios. Best practice: use BDD for acceptance criteria, not as a replacement for unit tests."
  },
  {
    cat: 4, level: "Lead",
    q: "How do you enforce test framework standards across multiple teams?",
    hint: "Inner-source model, shared libraries, linting rules, code review gates, documentation.",
    model: "Establish a QA guild or Centre of Excellence. Publish a shared test utilities library (npm/Maven package) that teams import — this enforces patterns by default. Add custom linting rules that fail builds on anti-patterns (e.g., Thread.sleep, hardcoded waits). Create runbooks and example projects. Run monthly framework office hours. Track adoption via build logs — flag teams still on old patterns."
  },
  {
    cat: 5, level: "Senior",
    q: "How do you integrate automated tests into a CI/CD pipeline effectively?",
    hint: "Fast feedback loop, test pyramid in pipeline stages, parallelisation, quality gates.",
    model: "Structure the pipeline in stages: unit tests (< 2 min), integration tests (< 10 min), smoke suite on deploy (< 5 min), full regression nightly. Use parallelisation in Jenkins/GitHub Actions with matrix builds. Set quality gates: pipeline fails if coverage drops below threshold or critical tests fail. Flaky tests go to quarantine — they don't block the pipeline but are tracked. Reports published via Allure."
  },
  {
    cat: 5, level: "Mid",
    q: "What is shift-left testing and how have you implemented it?",
    hint: "Early involvement, static analysis, unit test culture, dev-QA pairing.",
    model: "Shift-left means moving testing earlier in the SDLC. Practically: QA participates in story refinement to spot ambiguities, writes acceptance criteria with devs. Static analysis tools (SonarQube) in CI catch code smells at PR stage. QA pairs with devs on unit tests for critical flows. Definition of Done includes passing unit and integration tests. Bugs found in dev phase cost 10x less than in production."
  },
  {
    cat: 5, level: "Senior",
    q: "How do you manage test environments and test data in a CI/CD pipeline?",
    hint: "Environment parity, data seeding, database snapshots, feature flags, ephemeral environments.",
    model: "Use Infrastructure-as-Code (Terraform/Helm) so environments are reproducible. Test data: seed scripts run before test suites, data factories create context-specific records. For sensitive data, use synthetic data generators. Feature flags allow testing unreleased features in staging without affecting prod. Ephemeral environments per PR (via Kubernetes namespaces) eliminate environment contention. Snapshot and restore databases between suite runs."
  },
  {
    cat: 6, level: "Senior",
    q: "Tell me about a time you had to push back on releasing a product due to quality concerns.",
    hint: "STAR format — data-driven pushback, stakeholder communication, risk articulation.",
    model: "At CRED, two days before a major credit card feature launch, regression found a P1 bug in the payment reversal flow affecting 15% of transactions. I documented the defect with repro steps and potential financial impact. I presented to the PM and engineering lead with data — not emotion. We agreed on a 48-hour delay to fix and re-test the specific flow. The release went smoothly. Lesson: pushback must be data-driven and solution-oriented."
  },
  {
    cat: 6, level: "Lead",
    q: "How do you handle conflict between QA and development teams regarding bug severity?",
    hint: "Objective severity matrix, business impact framing, escalation path.",
    model: "Establish a shared severity matrix upfront — agreed upon by engineering, product, and QA. When conflict arises, use business impact framing: 'This bug blocks the primary user journey for X% of users, which maps to Y revenue impact.' Remove subjectivity. If disagreement persists, involve the PM as tiebreaker — they own the product risk decision. Document the decision and outcome for retrospectives."
  },
  {
    cat: 6, level: "Senior",
    q: "Describe how you've mentored junior QA engineers and what impact it had.",
    hint: "Structured growth plans, pairing, code reviews, autonomy progression.",
    model: "I create a 3-month growth plan for each junior: month 1 is shadowing and small tasks with guidance, month 2 is ownership of a feature test plan with review, month 3 is independent testing with mentorship available. I do weekly 1:1s focused on blockers and learning. I involve them in framework design discussions so they understand the 'why'. At CRED, two juniors I mentored were promoted to mid-level within 18 months."
  },
  {
    cat: 6, level: "Director",
    q: "How do you build the business case for investing in test automation?",
    hint: "ROI calculation, defect escape cost, velocity gains, risk reduction framing.",
    model: "Frame it in CFO language. Calculate the cost of manual regression: testers × hours × hourly rate × release frequency. Estimate automation ROI: upfront framework cost amortised over 12 months, saved regression hours, reduced production incidents (average P1 incident cost × reduction rate). Present three scenarios: conservative, expected, optimistic. Tie it to a strategic OKR — 'increase release cadence from monthly to weekly'. The business case writes itself."
  }
];

const CAT_NAMES = ['', 'Strategy', 'Automation', 'API', 'Framework', 'CI/CD', 'Behavioral'];
const LEVEL_BADGE = { Senior: 'badge-senior', Lead: 'badge-lead', Director: 'badge-director', Mid: 'badge-mid' };

let filtered = [...QUESTIONS];
let currentIdx = 0;
let currentCat = 0;

// DOM refs
const qMeta = document.getElementById('q-meta');
const qText = document.getElementById('q-text');
const hintBox = document.getElementById('hint-box');
const hintText = document.getElementById('hint-text');
const answerArea = document.getElementById('answer-area');
const aiResponse = document.getElementById('ai-response');
const qCounter = document.getElementById('q-counter');
const progress = document.getElementById('progress');
const quizSection = document.getElementById('quiz-section');
const askSection = document.getElementById('ask-section');
const askInput = document.getElementById('ask-input');
const askResponse = document.getElementById('ask-response');

function renderQuestion() {
  if (!filtered.length) return;
  const q = filtered[currentIdx];
  qMeta.innerHTML = `
    <span class="badge ${LEVEL_BADGE[q.level] || 'badge-mid'}">${q.level}</span>
    <span class="badge badge-cat">${CAT_NAMES[q.cat]}</span>
  `;
  qText.textContent = q.q;
  answerArea.value = '';
  aiResponse.style.display = 'none';
  hintBox.style.display = 'none';
  qCounter.textContent = `${currentIdx + 1} / ${filtered.length}`;
  progress.style.width = `${((currentIdx + 1) / filtered.length) * 100}%`;
}

function setCategory(cat) {
  currentCat = cat;
  document.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('active', i === cat));

  if (cat === 7) {
    quizSection.style.display = 'none';
    askSection.style.display = 'block';
    return;
  }
  quizSection.style.display = 'block';
  askSection.style.display = 'none';
  filtered = cat === 0 ? [...QUESTIONS] : QUESTIONS.filter(q => q.cat === cat);
  currentIdx = 0;
  renderQuestion();
}

function showLoading(el) {
  el.style.display = 'block';
  el.innerHTML = `<span class="loading"><span class="dots"><span></span><span></span><span></span></span> Thinking…</span>`;
}

function showHint() {
  const q = filtered[currentIdx];
  hintText.textContent = q.hint;
  hintBox.style.display = 'flex';
}

function showModelAnswer() {
  const q = filtered[currentIdx];
  aiResponse.style.display = 'block';
  aiResponse.innerHTML = `<strong>Model answer</strong><br><br>${q.model}`;
}

async function getAIFeedback() {
  const answer = answerArea.value.trim();
  if (!answer) { answerArea.focus(); return; }
  const q = filtered[currentIdx];
  showLoading(aiResponse);

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: `You are an expert QA interview coach with 15+ years of experience. Evaluate the candidate's answer to a QA interview question. Be constructive, specific, and practical. Structure: 1) What's strong (1-2 points), 2) What's missing or could be stronger (1-2 points), 3) One key phrase or concept to add. Under 160 words. Plain text with line breaks only.`,
        messages: [{
          role: 'user',
          content: `Question: ${q.q}\n\nCandidate's answer: ${answer}\n\nModel answer for reference: ${q.model}`
        }]
      })
    });
    const data = await res.json();
    const text = data.content?.find(b => b.type === 'text')?.text || 'Could not get feedback.';
    aiResponse.innerHTML = `<strong>AI Feedback</strong><br><br>${text.replace(/\n/g, '<br>')}`;
  } catch (e) {
    aiResponse.innerHTML = 'Error getting feedback. Check your connection and try again.';
  }
}

async function askQuestion(q) {
  const question = q || askInput.value.trim();
  if (!question) { askInput.focus(); return; }
  showLoading(askResponse);

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: `You are a senior QA architect and interview coach with 15+ years of experience across fintech, mobile, and enterprise domains. Answer QA questions clearly, concisely, and with practical examples. Under 200 words. Plain text with line breaks only.`,
        messages: [{ role: 'user', content: question }]
      })
    });
    const data = await res.json();
    const text = data.content?.find(b => b.type === 'text')?.text || 'Could not get answer.';
    askResponse.innerHTML = `<strong>QA Buddy</strong><br><br>${text.replace(/\n/g, '<br>')}`;
  } catch (e) {
    askResponse.innerHTML = 'Error. Check your connection and try again.';
  }
}

// Tab clicks
document.querySelectorAll('.tab').forEach((tab, i) => {
  tab.addEventListener('click', () => setCategory(i));
});

// Nav buttons
document.getElementById('btn-prev').addEventListener('click', () => {
  currentIdx = (currentIdx - 1 + filtered.length) % filtered.length;
  renderQuestion();
});
document.getElementById('btn-next').addEventListener('click', () => {
  currentIdx = (currentIdx + 1) % filtered.length;
  renderQuestion();
});
document.getElementById('btn-random').addEventListener('click', () => {
  currentIdx = Math.floor(Math.random() * filtered.length);
  renderQuestion();
});
document.getElementById('btn-hint').addEventListener('click', showHint);
document.getElementById('btn-feedback').addEventListener('click', getAIFeedback);
document.getElementById('btn-model').addEventListener('click', showModelAnswer);
document.getElementById('btn-ask').addEventListener('click', () => askQuestion());

// Ask input enter key
askInput.addEventListener('keydown', e => { if (e.key === 'Enter') askQuestion(); });

// Quick chips
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    askInput.value = chip.textContent;
    askQuestion(chip.textContent);
  });
});

// Init
renderQuestion();
