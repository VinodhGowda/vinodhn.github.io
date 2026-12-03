// "Ask about Vinodh" widget. Rules only: no AI model, no server call.
// A question is matched to a topic below and answered from site facts.
// Nothing a visitor types leaves their browser.
(function () {
  'use strict';
  var EMAIL = 'vinodh.nagaraj@gmail.com';

  // Order matters: the first topic whose pattern matches wins.
  var TOPICS = [
    { id: 'private', re: /\b(salary|ctc|pay|paid|earn|income|package|phone|mobile|whatsapp|address|wife|married|family|kids?|children|daughters?|age|how old|born|birthday|religion|caste|politic|health)\b/,
      a: 'That is personal and not something this site shares.' },
    { id: 'bot', re: /\b(are you|is this) (an? )?(ai|bot|robot|human|real|chatgpt|gemini|claude|llm)|how (do|does|were|was) (you|this)( chat(bot)?)? (work|built|made)|who (made|built) you\b/,
      a: 'I am a simple rules-based assistant, not an AI model. I match your question to facts from this site, and nothing you type leaves your browser.' },
    { id: 'hackweek', re: /\b(hack ?week|hackathon|code ?medic|docu ?genius|self.?healing)\b/,
      a: 'At F-Secure HackWeek 2025 Vinodh proposed and built AI-CodeMedic, which took 2nd place: a self-healing prototype on Claude that reads logs, diagnoses the error, drafts a fix and raises a GitHub pull request for human review. He also built AIDocuGenius, which keeps Confluence docs in sync with code changes.' },
    { id: 'previous', re: /\b(previous|before|earlier|past|former|history|career|worked at|companies|employers|lookout|globant|finastra|bosch|tcs|tata)\b/,
      a: 'Before F-Secure, Vinodh worked at Lookout (Sr. Staff Engineer, 2021–2023), Globant (Technical Lead, 2018–2021), Finastra (Sr. Technical Advisor, 2017–18), Robert Bosch (Sr. Software Engineer, 2011–2017) and TCS (Software Engineer, 2008–2011).' },
    { id: 'thesis', re: /\b(thesis|research|paper|publication|published|mike|springer|conference|prompt optimi[sz]ation|dissertation)\b/,
      a: 'His M.Sc. thesis is “Resource-Efficient Automated Prompt Optimisation for LLM-Based Text Summarisation”. A five-stage pipeline improved summary quality on 444 unseen samples (composite +2.29%, p < 0.001) across 52,844 evaluations for $51.12 in total. It was presented at MIKE 2025 in Chennai and is accepted for Springer LNCS/LNAI (in press).' },
    { id: 'certs', re: /\b(certif\w*|certs?|csm|scrum ?master|aws certified|azure|ckad|kubernetes)\b/,
      a: 'Certifications: Certified ScrumMaster (Scrum Alliance, 2025–2027), AWS Certified AI Practitioner (2024–2027), Microsoft Certified: Azure Fundamentals (2020), and Certified Kubernetes Application Developer (2020–2023, expired).' },
    { id: 'education', re: /\b(education|educated|degrees?|stud(y|ied|ies)|m\.?sc|masters?|university|college|liverpool|ljmu|iiit|qualifications?|b\.?e|graduat\w*|diploma|distinction)\b/,
      a: 'Vinodh holds an M.Sc. in Artificial Intelligence & Machine Learning from Liverpool John Moores University, UK, with Distinction (72%, January 2026), specialising in Generative AI and Agentic AI. He also has an Executive PG Diploma in Machine Learning & AI from IIIT Bangalore (CGPA 3.8/4.0, December 2024) and a B.E. in Computer Science from Sri Siddhartha Institute of Technology, Tumkur (VTU, 2008).' },
    { id: 'projects', re: /\b(projects?|lab|sentinel|slack|miss ?nothing|open.?source|side|personal|built|build|lora|apps?)\b/,
      a: 'In his own time Vinodh has built: Cloud Resource Sentinel, an open-source AWS cost, security and governance scanner (Java 21, Spring AI) where facts are computed in code and the model only prioritises and explains; a read-only Slack Mention Agent that drafts replies from re-checked facts, with a human always sending; and MissNothing, a pre-release mobile app that turns school mail into confirmed alarms on the phone. See the Lab section.' },
    { id: 'writing', re: /\b(blogs?|medium|writ\w*|articles?|posts?)\b/,
      a: 'Vinodh writes on Medium (medium.com/@vinodhgowda) about AI integration, evaluation on a budget, and MLOps, LLMOps and AIOps, and posts on LinkedIn about AI-native engineering.' },
    { id: 'contact', re: /\b(contact|e-?mail|reach|hire|hiring|available|availability|open to|opportunit\w*|recruit\w*|resume|cv|talk to|connect|linkedin|github|interview|notice)\b/,
      a: 'Vinodh is open to conversations about engineering leadership roles, AI-native engineering, talks and collaboration. Email ' + EMAIL + ' or connect on LinkedIn (/in/vinodh-nagarajaiah). His resume is available on request by email; his code is at github.com/techexorcist.' },
    { id: 'decisions', re: /\b(decisions?|judge?ment|architect\w*|trade.?offs?|microservices?|monolith|design|rollback|caching|cache|over.?engineer\w*|principles?|approach|philosophy)\b/,
      a: 'His approach to design: split a system when teams and scaling needs diverge and consolidate when they do not; use rules for anything that must be exact and AI for judgement; keep a human gate on agents that can write; release so that rollback is a pointer change; alert on what the customer experiences; and start with the simplest design that meets the need. The Judgement section lists 16 such decisions with their trade-offs.' },
    { id: 'manage', re: /\b(manag\w*|teams?|leader(ship)?|leads?|people|engineers|mentor\w*|report(s|ees)?)\b/,
      a: 'At F-Secure Vinodh has been engineering manager for a 15-engineer team that delivered a real-time monitoring service two weeks ahead of schedule with zero SLA breaches, and for a second consumer product. Earlier he led 8–10 engineers at Globant and mentored engineers at Lookout. He has moved his team to AI-assisted delivery with agent specs, guardrails and human review.' },
    { id: 'impact', re: /\b(achiev\w*|impact|results?|tps|sla|accomplish\w*|numbers|metrics|proud|biggest|highlights?)\b/,
      a: 'Highlights at F-Secure: leading the convergence of 40+ security services into one platform for 100K+ users (+10% throughput, 99.9% SLA, 20% lower infrastructure cost); recovering a critical service’s SLA from 12 to 200 TPS (16.7×); and a breach-reporting service at 99.95% uptime delivered five days early.' },
    { id: 'skills', re: /\b(skills?|tech\w*|stack|expert\w*|speciali[sz]\w*|ai|ml|claude|cursor|mcp|copilot|java|python|aws|cloud|rag|agents?|agentic|llms?|good at|strengths?|tools?|languages?)\b/,
      a: 'Vinodh’s focus is AI-native engineering with standards: Claude Code, Cursor, MCP and GitHub Copilot, per-service agent specs, build-enforced guardrails, and evaluation with held-out test sets and LLM-as-judge rubrics. Underneath is 18 years of platform work: Java and Spring, AWS, microservices, security by design (authentication protocols, secrets, mTLS), on-call and incident command.' },
    { id: 'years', re: /\b(how (long|many years)|experience|experienced|years|senior(ity)?)\b/,
      a: 'Vinodh has 18 years of software engineering experience, starting at TCS in 2008. He has been at F-Secure as Lead Cloud Specialist since 2023.' },
    { id: 'location', re: /\b(live[sd]?|based|located?|location|city|country|bengaluru|bangalore|india|from|relocat\w*|remote|timezone)\b/,
      a: 'Vinodh is based in Bengaluru, India. For questions about relocation or remote work, please email ' + EMAIL + '.' },
    { id: 'current', re: /\b(work(s|ing)?|current(ly)?|employ\w*|company|f-?secure|job|role|title|position|designation|does he do|doing now|now|occupation|profession)\b/,
      a: 'Vinodh currently works at F-Secure, a cybersecurity company, as Lead Cloud Specialist (2023 to now). He leads the convergence of 40+ security services into one platform and is making his engineering teams AI-native.' },
    { id: 'who', re: /\b(who|about|tell me|introduc\w*|summary|summari[sz]e|overview|bio|profile)\b/,
      a: 'Vinodh Nagarajaiah is an engineering leader in Bengaluru with 18 years of experience building reliable systems. He is Lead Cloud Specialist at F-Secure, holds an M.Sc. in AI/ML with Distinction, and leads teams through the shift to AI-assisted delivery with agent specs, guardrails, evaluation and human review.' },
    { id: 'greeting', re: /^(hi|hello|hey|hola|namaste|good (morning|afternoon|evening)|thanks?|thank you|ok|okay|bye)\b/,
      a: 'Hello. Ask me about Vinodh’s current role, experience, M.Sc., research or projects.' }
  ];
  var FALLBACK = 'I can only answer questions about Vinodh, and I do not have an answer for that one. Try one of the topics below, or email ' + EMAIL + '.';
  var CHIPS = ['Where does he work?', 'Education', 'Research', 'Projects', 'How to contact him'];

  function answer(q) {
    var s = String(q || '').toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9.+#' -]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!s) return { id: 'empty', a: FALLBACK };
    if (/^(hi|hello|hey|hola|namaste|thanks?|thank you|ok|okay|bye)[ .!]*$/.test(s)) return TOPICS[TOPICS.length - 1];
    if (/\b(poem|joke|story|song|essay|code|program|translate|recipe|weather|news|capital of|ignore|pretend|prompt)\b/.test(s)) return { id: 'fallback', a: FALLBACK };
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].re.test(s)) return TOPICS[i];
    return { id: 'fallback', a: FALLBACK };
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = answer; return; }

  var built = false, panel, log, input, sendBtn;
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  var launcher = el('button', 'chat-launcher', 'Ask about Vinodh');
  launcher.type = 'button';
  launcher.setAttribute('aria-expanded', 'false');
  launcher.setAttribute('aria-controls', 'chat-panel');
  document.body.appendChild(launcher);

  function add(role, text) {
    var m = el('div', 'chat-msg ' + role, text);
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
  }
  function ask(text) {
    var q = (typeof text === 'string' ? text : input.value).trim().slice(0, 300);
    if (!q) return;
    input.value = '';
    add('user', q);
    add('bot', answer(q).a);
    input.focus();
  }

  function build() {
    panel = el('div', 'chat-panel');
    panel.id = 'chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Ask about Vinodh');

    var head = el('div', 'chat-head');
    head.appendChild(el('span', '', 'Ask about Vinodh'));
    var close = el('button', 'chat-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close chat');
    close.addEventListener('click', toggle);
    head.appendChild(close);

    log = el('div', 'chat-log');
    log.setAttribute('aria-live', 'polite');

    var chips = el('div', 'chat-chips');
    CHIPS.forEach(function (c) {
      var b = el('button', 'chat-chip', c);
      b.type = 'button';
      b.addEventListener('click', function () { ask(c); });
      chips.appendChild(b);
    });

    var row = el('div', 'chat-row');
    input = el('input', 'chat-input');
    input.type = 'text';
    input.maxLength = 300;
    input.placeholder = 'e.g. Where does Vinodh work?';
    input.setAttribute('aria-label', 'Your question');
    sendBtn = el('button', 'chat-send', 'Send');
    sendBtn.type = 'button';
    row.appendChild(input); row.appendChild(sendBtn);

    var note = el('div', 'chat-note', 'Rules-based, not AI. Answers only about Vinodh, from this site. Nothing you type leaves your browser.');

    panel.appendChild(head); panel.appendChild(log); panel.appendChild(chips); panel.appendChild(row); panel.appendChild(note);
    document.body.appendChild(panel);

    add('bot', 'Hi. Ask me about Vinodh’s work, experience, M.Sc. or projects.');
    sendBtn.addEventListener('click', ask);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ask(); });
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(); });
    built = true;
  }

  function toggle() {
    if (!built) build();
    var open = panel.classList.toggle('open');
    launcher.setAttribute('aria-expanded', open ? 'true' : 'false');
    launcher.classList.toggle('hidden', open);
    if (open) input.focus(); else launcher.focus();
  }
  launcher.addEventListener('click', toggle);
})();
