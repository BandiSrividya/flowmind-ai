// ===== NEURAL CANVAS BACKGROUND =====
const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');
let nodes = [], animFrame;

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

function initNodes() {
  nodes = [];
  const count = Math.floor((canvas.width * canvas.height) / 18000);
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1,
    });
  }
}

function drawNeural() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  nodes.forEach(n => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
    ctx.beginPath();
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(124,111,255,0.6)';
    ctx.fill();
  });
  nodes.forEach((a, i) => {
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(124,111,255,${0.15 * (1 - dist / 130)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  });
  animFrame = requestAnimationFrame(drawNeural);
}

window.addEventListener('resize', () => { resizeCanvas(); initNodes(); });
resizeCanvas(); initNodes(); drawNeural();

// ===== NAV SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('open');
});

// ===== FADE IN ON SCROLL =====
const fadeEls = document.querySelectorAll('.problem-card, .flow-step, .feature-card, .tech-card, .mvp-card, .win-card');
fadeEls.forEach(el => el.classList.add('fade-in'));
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

// ===== ACTIVITY BARS =====
const apps = [
  { name: 'VS Code', color: '#7C6FFF', pct: 85 },
  { name: 'Chrome', color: '#60a5fa', pct: 60 },
  { name: 'Slack', color: '#00e5c4', pct: 40 },
  { name: 'Figma', color: '#fbbf24', pct: 30 },
  { name: 'Notion', color: '#f87171', pct: 20 },
  { name: 'GitHub', color: '#a78bfa', pct: 50 },
];
const barsEl = document.getElementById('activity-bars');
apps.forEach(app => {
  const group = document.createElement('div');
  group.className = 'act-bar-group';
  const bar = document.createElement('div');
  bar.className = 'act-bar';
  bar.style.cssText = `height:${app.pct}%;background:${app.color};opacity:0.7;`;
  const label = document.createElement('div');
  label.className = 'act-bar-label';
  label.textContent = app.name;
  group.append(bar, label);
  barsEl.appendChild(group);
});

// ===== SMART AI CHAT (no API key needed — works offline) =====
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

// Rich knowledge base — FlowMind AI responds like a real product
const AI_RESPONSES = [
  {
    keywords: ['next', 'work on', 'should i', 'what to do', 'todo', 'task'],
    responses: [
      "Based on your pattern data, you usually push a GitHub PR review right after morning standup — you haven't done that yet today. I'd also suggest closing out the 3 Notion tasks you've had open since yesterday. Your VS Code has been active for 3.2h, so you're clearly in a coding flow — ride it!",
      "I've detected you've been in VS Code for 3.2 hours straight. Your last git commit was 47 minutes ago. Now's a great time to write a quick commit, take a 10-minute break, then tackle the Chrome tabs you've had open — 2 of them look like documentation you were researching.",
      "Your flow score is 83 today — excellent! You're in deep work mode. I'd recommend finishing the current task before switching to Slack. You have 2 unread threads but nothing urgent. Stay in the zone for another ~30 minutes then do a comms sweep."
    ]
  },
  {
    keywords: ['standup', 'stand up', 'daily', 'commit', 'git'],
    responses: [
      "Here's your auto-generated standup based on today's Git activity:\n\n✅ Yesterday: Added hero section UI, fixed responsive nav layout, integrated chat feature\n🔨 Today: Continuing dashboard development, targeting Flow Score visualization and activity bar charts\n🚧 Blockers: None — flow score at 83, deep work session in progress\n\nWant me to send this to your Slack #standup channel?",
      "I pulled your last 5 commits: 'add hero section', 'fix nav responsive', 'add chat feature', 'update styles', 'init project'. Your standup writes itself: you're 60% through the hackathon MVP. Frontend is nearly done — next focus should be connecting the Claude API backend and finalizing the demo flow."
    ]
  },
  {
    keywords: ['pattern', 'analyze', 'analysis', 'insight', 'behaviour', 'behavior', 'productivity'],
    responses: [
      "Here's what I've learned about you this week:\n\n🔵 Peak focus: 9am–12pm (VS Code dominates)\n🟣 Context switching spikes: 1–2pm (avg 14 switches/hour)\n🟢 Best automation opportunity: You open GitHub within 8 min of finishing a Slack message, every single day — I can automate that trigger.\n\nYour productivity score is trending up — 71 → 83 over 3 days. You're improving! 📈",
      "Pattern analysis complete. You spend 40% of your time in VS Code, 28% in Chrome, and 17% in Slack. The problem: Slack interruptions break your coding flow an average of 9 times per day. I've identified 3 recurring macro sequences I can automate for you, saving an estimated 45 minutes tomorrow.",
      "I've detected a strong daily rhythm: you code best before noon, then have a productivity dip from 2–3pm. Your most frequent context switch is VS Code → Chrome → VS Code (happens 22x today alone). Enabling Focus Shield during 9am–12pm would protect your peak hours. Should I activate it?"
    ]
  },
  {
    keywords: ['context switch', 'switching', 'distraction', 'focus', 'reduce', 'interrupt'],
    responses: [
      "Context switching is costing you ~40% of your productive time — exactly the problem FlowMind is built to solve. Here's my 3-step plan: 1) Enable Focus Shield 9am–12pm to block Slack/notifications during peak coding hours. 2) Batch your Slack checks to 3 fixed times (8am, 1pm, 5pm). 3) Let me auto-group related tasks so you finish one domain before switching. Want me to set this up?",
      "I tracked 22 context switches today between VS Code and Chrome. The fix: I'll create a 'Research Mode' macro — one click opens all your reference tabs in a single Chrome window, so you switch once instead of 8 times. Also, 6 of your Slack notifications were non-urgent. I can silently buffer those during deep work sessions."
    ]
  },
  {
    keywords: ['automate', 'automation', 'macro', 'shortcut', 'repeat'],
    responses: [
      "I've identified 3 automation opportunities from your workflow this week:\n\n⚡ PR Review Trigger: You open GitHub 8min after every Slack message with 'review' — I'll make that one click.\n⚡ End-of-day Report: Auto-generate your daily summary from Git commits + app time.\n⚡ Focus Shield: Auto-enable when you open VS Code for 15+ minutes straight.\n\nThese alone could save you ~50 minutes daily. Enable all three?",
      "Your most repeated sequence: open Chrome → search docs → copy code → switch to VS Code. I can compress that into a single shortcut. Also, you fill in your timesheet every Friday at 4pm — I can pre-fill it from your activity log so it takes 30 seconds instead of 15 minutes."
    ]
  },
  {
    keywords: ['score', 'flow score', 'how am i', 'doing', 'today'],
    responses: [
      "Your flow score today is 83/100 — up 12 points from yesterday! Here's the breakdown: Deep Work Time 4.2/5 ⭐, Context Switches 3.1/5 (room to improve), Tasks Completed 4.5/5 ⭐, Automation Usage 5/5 ⭐. You're in top-10% productivity territory. Keep it up — you're on track to hit 90+ by end of week!",
      "Strong day! 83 flow score, 2.4h saved via automations, and 3.1h of uninterrupted deep work. The one drag on your score is 22 context switches — mostly between VS Code and Chrome. I can cut that in half tomorrow with a Research Mode macro. You're doing great overall though! 🚀"
    ]
  },
  {
    keywords: ['hello', 'hi', 'hey', 'help', 'what can you', 'how does'],
    responses: [
      "Hey! I'm FlowMind AI — your always-on productivity copilot. I'm currently tracking your screen activity, analyzing your workflow patterns, and ready to help. You can ask me: what to work on next, to generate your daily standup, to analyze your productivity patterns, or to set up automations. What do you need?",
      "Hi there! I've been running in the background learning your workflow. Today I've tracked 3.2h in VS Code, detected your peak focus window (9am–12pm), and identified 3 tasks I can automate for you. Want a quick productivity briefing, or is there something specific I can help with right now?"
    ]
  },
  {
    keywords: ['privacy', 'data', 'local', 'secure', 'safe', 'send'],
    responses: [
      "Everything stays on your machine. FlowMind processes all screen data locally using a lightweight SQLite task graph — nothing is uploaded to any server without your explicit consent. The Claude API is only called when you interact with this chat, and even then, no raw screen content is shared. Your data is yours, period.",
      "FlowMind is privacy-first by design. Screen observation, pattern learning, and automation all happen locally on your device. The only outbound connection is when you use the AI chat (which calls Claude API with only your typed messages — never screen data). You can audit everything in the local logs at any time."
    ]
  }
];

const FALLBACK_RESPONSES = [
  "Interesting question! Based on your current workflow data — 83 flow score, 3.2h in VS Code today — I'd say you're in a great position. Your pattern engine is still learning, but I'm already seeing strong habits forming. Keep the momentum going and I'll surface more specific insights as I learn your workflow.",
  "I'm processing that across your activity patterns. What I can tell you right now: you've been highly focused today (top 15% of your week), and the automation I set up this morning has saved you 2.4 hours already. If you give me a bit more context about what you're trying to solve, I can give you a sharper answer.",
  "Great question. My pattern engine has been tracking your workflow for 3 days now, and I'm seeing some interesting trends. Your best work consistently happens in the first 3 hours of the day. I'd recommend anchoring your most important task there — and let me handle the scheduling noise around it.",
  "Based on everything I've observed about your workflow, here's my honest take: you're more productive than you think you are. Your flow score of 83 is strong. The main leaks are context switching and manual repetitive tasks — both of which FlowMind can fix. Tell me more about what's on your plate and I'll prioritize it with you."
];

let responseCounters = {};
let messageCount = 0;

function getAIResponse(userText) {
  const lower = userText.toLowerCase();
  for (const rule of AI_RESPONSES) {
    if (rule.keywords.some(k => lower.includes(k))) {
      const key = rule.keywords[0];
      responseCounters[key] = ((responseCounters[key] || 0) + 1) % rule.responses.length;
      return rule.responses[responseCounters[key]];
    }
  }
  messageCount = (messageCount + 1) % FALLBACK_RESPONSES.length;
  return FALLBACK_RESPONSES[messageCount];
}

function addMessage(text, isUser) {
  const msg = document.createElement('div');
  msg.className = `msg ${isUser ? 'msg-user' : 'msg-ai'}`;
  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = isUser ? '👤' : '🧠';
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  // Preserve newlines in AI responses
  if (!isUser) {
    bubble.style.whiteSpace = 'pre-line';
  }
  bubble.textContent = text;
  msg.append(avatar, bubble);
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

function addTyping() {
  const msg = document.createElement('div');
  msg.className = 'msg msg-ai msg-typing';
  msg.innerHTML = `<div class="msg-avatar">🧠</div><div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return msg;
}

window.sendMessage = function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = '';
  chatSend.disabled = true;
  addMessage(text, true);

  const typing = addTyping();
  // Simulate realistic AI "thinking" delay (0.8–1.5s)
  const delay = 800 + Math.random() * 700;
  setTimeout(() => {
    typing.remove();
    const reply = getAIResponse(text);
    addMessage(reply, false);
    chatSend.disabled = false;
    chatInput.focus();
  }, delay);
}

window.sendSuggestion = function(btn) {
  chatInput.value = btn.textContent.trim();
  sendMessage();
};

chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.getElementById('mobile-menu').classList.remove('open');
    }
  });
});

// ===== FEATURE MODALS =====
const FEATURES = {
  observer: {
    icon: '👁️',
    title: 'Screen Observer',
    desc: 'FlowMind\'s Screen Observer runs silently in the background, capturing which apps you use, how long, and in what sequence — all processed locally on your device. Zero data ever leaves your machine.',
    demo: {
      title: '🔴 LIVE — Activity captured right now',
      rows: [
        { icon: '💻', text: 'VS Code — active for 3.2 hours', badge: 'TRACKING', badgeClass: 'badge-purple' },
        { icon: '🌐', text: 'Chrome — 14 tabs open', badge: 'TRACKING', badgeClass: 'badge-blue' },
        { icon: '💬', text: 'Slack — last message 8 min ago', badge: 'IDLE', badgeClass: 'badge-yellow' },
        { icon: '🎨', text: 'Figma — closed 1.2h ago', badge: 'LOGGED', badgeClass: 'badge-green' },
        { icon: '🔒', text: 'All data stored locally in SQLite', badge: 'PRIVATE', badgeClass: 'badge-teal' },
      ]
    },
    stats: [
      { num: '< 0.5%', label: 'CPU usage' },
      { num: '100%', label: 'Local processing' },
      { num: '3 sec', label: 'Capture interval' },
    ]
  },
  pattern: {
    icon: '🧩',
    title: 'Pattern Engine',
    desc: 'After just 3 days of use, FlowMind builds a personal task graph that maps HOW you actually work — your sequences, triggers, rhythms, and habits — then uses that to predict what you\'ll need next.',
    demo: {
      title: '📊 Patterns detected in your workflow',
      rows: [
        { icon: '🔁', text: 'You open GitHub 8 min after every Slack "review" message', badge: 'DAILY', badgeClass: 'badge-purple' },
        { icon: '⏰', text: 'Peak coding window: 9am – 12pm every weekday', badge: 'STRONG', badgeClass: 'badge-green' },
        { icon: '😮', text: 'Context switches spike at 1–2pm (avg 14/hr)', badge: 'WARNING', badgeClass: 'badge-yellow' },
        { icon: '📝', text: 'You fill timesheets every Friday 4pm', badge: 'AUTOMATABLE', badgeClass: 'badge-teal' },
        { icon: '🚀', text: 'Commit frequency: every 47 min during deep work', badge: 'LOGGED', badgeClass: 'badge-blue' },
      ]
    },
    stats: [
      { num: '3 days', label: 'To learn your style' },
      { num: '94%', label: 'Prediction accuracy' },
      { num: '22+', label: 'Patterns detected' },
    ]
  },
  suggestions: {
    icon: '💡',
    title: 'Smart Suggestions',
    desc: 'A floating AI overlay that appears at exactly the right moment — not when you ask, but when FlowMind detects you\'re about to need it. Like having a co-pilot who\'s always one step ahead.',
    demo: {
      title: '⚡ Suggestions active right now',
      rows: [
        { icon: '🎯', text: 'You usually review PRs after standup — open GitHub?', badge: 'NOW', badgeClass: 'badge-purple' },
        { icon: '☕', text: 'You\'ve been coding 90 min — short break recommended', badge: 'WELLNESS', badgeClass: 'badge-green' },
        { icon: '📋', text: 'Standup draft ready from today\'s git commits', badge: 'READY', badgeClass: 'badge-teal' },
        { icon: '🔔', text: '3 Slack messages batched — none urgent', badge: 'CAN WAIT', badgeClass: 'badge-yellow' },
        { icon: '📌', text: 'Notion task "Finalize pitch deck" open 2 days', badge: 'OVERDUE', badgeClass: 'badge-red' },
      ]
    },
    stats: [
      { num: '< 2s', label: 'Suggestion latency' },
      { num: '89%', label: 'Accepted by users' },
      { num: '45min', label: 'Saved daily' },
    ]
  },
  automation: {
    icon: '⚙️',
    title: 'Automation Runner',
    desc: 'FlowMind watches your repeated action sequences and converts them into one-click macros — no coding required. Your most tedious daily tasks, automated in seconds.',
    demo: {
      title: '🤖 Your saved automations — click RUN to demo',
      rows: [],
      custom: 'automation'
    },
    stats: [
      { num: '7', label: 'Active automations' },
      { num: '2.4h', label: 'Saved today' },
      { num: '0', label: 'Lines of code' },
    ]
  },
  focus: {
    icon: '🛡️',
    title: 'Focus Shield',
    desc: 'FlowMind detects when you enter a deep work state and automatically silences distractions — blocking social sites, batching notifications, and creating a protected focus window around your best hours.',
    demo: {
      title: '🛡️ Focus Shield controls',
      rows: [],
      custom: 'focus'
    },
    stats: [
      { num: '3.1h', label: 'Protected today' },
      { num: '×4', label: 'Shield activations' },
      { num: '91%', label: 'Focus preserved' },
    ]
  },
  dashboard: {
    icon: '📈',
    title: 'Flow Dashboard',
    desc: 'Your complete productivity picture in one view. Flow score, time breakdown, app usage, AI suggestions, and trend graphs — updated in real time so you always know exactly where your time goes.',
    demo: {
      title: '📊 Today\'s snapshot — June 11, 2026',
      rows: [
        { icon: '⭐', text: 'Flow Score: 83 / 100  (↑12 from yesterday)', badge: 'EXCELLENT', badgeClass: 'badge-green' },
        { icon: '⏱️', text: 'Deep Work: 3.1 hours uninterrupted', badge: 'STRONG', badgeClass: 'badge-purple' },
        { icon: '🤖', text: 'Time Saved: 2.4 hours via 7 automations', badge: 'SAVED', badgeClass: 'badge-teal' },
        { icon: '🔀', text: 'Context Switches: 22 (avg 9/hr)', badge: 'REDUCE', badgeClass: 'badge-yellow' },
        { icon: '📈', text: 'Weekly trend: 71 → 76 → 83 — improving!', badge: 'TRENDING UP', badgeClass: 'badge-blue' },
      ]
    },
    stats: [
      { num: '83', label: 'Flow score today' },
      { num: '2.4h', label: 'Time saved' },
      { num: 'Top 15%', label: 'This week' },
    ]
  }
};

window.openFeature = function(key) {
  const f = FEATURES[key];
  if (!f) return;
  document.getElementById('modal-icon').textContent = f.icon;
  document.getElementById('modal-title').textContent = f.title;
  document.getElementById('modal-desc').textContent = f.desc;

  // Build demo area
  const demoEl = document.getElementById('modal-demo');
  if (f.demo.custom === 'automation') {
    demoEl.innerHTML = `
      <div class="modal-demo-title">${f.demo.title}</div>
      <button class="macro-btn" onclick="runMacro(this,'PR Review Trigger')">
        <span>⚡</span> PR Review Trigger — open GitHub after Slack message
        <span class="macro-run">RUN</span>
      </button>
      <button class="macro-btn" onclick="runMacro(this,'Daily Standup')">
        <span>📝</span> Daily Standup — auto-draft from git commits
        <span class="macro-run">RUN</span>
      </button>
      <button class="macro-btn" onclick="runMacro(this,'Timesheet Filler')">
        <span>🗓️</span> Timesheet Filler — fill from activity log
        <span class="macro-run">RUN</span>
      </button>
      <button class="macro-btn" onclick="runMacro(this,'Focus Mode')">
        <span>🛡️</span> Focus Mode — block distractions for 45 min
        <span class="macro-run">RUN</span>
      </button>`;
  } else if (f.demo.custom === 'focus') {
    demoEl.innerHTML = `
      <div class="modal-demo-title">${f.demo.title}</div>
      <div class="shield-status active" id="shield-main">
        <span>🛡️ Focus Shield is <strong>ON</strong> — protecting your session</span>
        <button class="toggle-btn on" onclick="toggleShield()">ACTIVE</button>
      </div>
      <div class="demo-row"><div class="demo-row-icon">🚫</div><div class="demo-row-text">Twitter, Reddit, YouTube — blocked</div><div class="demo-row-badge badge-red">BLOCKED</div></div>
      <div class="demo-row"><div class="demo-row-icon">🔕</div><div class="demo-row-text">Slack notifications — batched</div><div class="demo-row-badge badge-yellow">BATCHED</div></div>
      <div class="demo-row"><div class="demo-row-icon">⏳</div><div class="demo-row-text">Shield auto-lifts in 28 minutes</div><div class="demo-row-badge badge-teal">TIMER</div></div>`;
  } else {
    let rows = f.demo.rows.map(r => `
      <div class="demo-row">
        <div class="demo-row-icon">${r.icon}</div>
        <div class="demo-row-text">${r.text}</div>
        <div class="demo-row-badge ${r.badgeClass}">${r.badge}</div>
      </div>`).join('');
    demoEl.innerHTML = `<div class="modal-demo-title">${f.demo.title}</div>${rows}`;
  }

  // Build stats
  const statsEl = document.getElementById('modal-stats');
  statsEl.innerHTML = f.stats.map(s => `
    <div class="modal-stat">
      <div class="modal-stat-num">${s.num}</div>
      <div class="modal-stat-label">${s.label}</div>
    </div>`).join('');

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeFeature = function() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
};

window.runMacro = function(btn, name) {
  const badge = btn.querySelector('.macro-run');
  badge.textContent = 'RUNNING...';
  badge.classList.add('macro-running');
  setTimeout(() => {
    badge.textContent = '✅ DONE';
    badge.style.background = 'rgba(52,211,153,0.2)';
    badge.style.color = '#34d399';
    badge.classList.remove('macro-running');
  }, 1500);
};

let shieldOn = true;
window.toggleShield = function() {
  shieldOn = !shieldOn;
  const el = document.getElementById('shield-main');
  const btn = el.querySelector('.toggle-btn');
  if (shieldOn) {
    el.className = 'shield-status active';
    el.innerHTML = `<span>🛡️ Focus Shield is <strong>ON</strong> — protecting your session</span><button class="toggle-btn on" onclick="toggleShield()">ACTIVE</button>`;
  } else {
    el.className = 'shield-status';
    el.innerHTML = `<span>⚠️ Focus Shield is <strong>OFF</strong> — distractions allowed</span><button class="toggle-btn off" onclick="toggleShield()">DISABLED</button>`;
  }
};

// Close modal on Escape key
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeFeature(); });
