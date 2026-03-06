// script.js
// Student Compliment Generator logic and navigation

// Compliment data by category
const compliments = {
  "Homework Help": [
    "Thanks for explaining that problem to me. You made it much clearer.",
    "I appreciate the time you took to help me understand the topic.",
    "Your explanation really helped me understand the homework.",
    "You made a difficult question feel easy.",
    "Thanks for helping me stay on track with the assignment."
  ],
  "Kindness": [
    "You always make people feel included.",
    "Your kindness really makes our class better.",
    "You are always thoughtful toward others.",
    "You make people feel comfortable and welcome.",
    "Your positive attitude helps everyone."
  ],
  "Teamwork": [
    "You worked really hard on our group project.",
    "Our team succeeded because of your effort.",
    "You always contribute great ideas.",
    "You help the whole group stay organized.",
    "Working with you makes teamwork easier."
  ],
  "Encouragement": [
    "You always motivate people when they feel stuck.",
    "Your positivity helps everyone stay focused.",
    "You remind people not to give up.",
    "You help others believe in themselves.",
    "Your encouragement really boosts team spirit."
  ],
  "Friendship": [
    "You’re a really supportive friend.",
    "I appreciate how you always listen.",
    "You make school more enjoyable.",
    "You always look out for your friends.",
    "You bring great energy to the group."
  ]
};

// Daily positivity messages
const positivityMessages = [
  "You are capable of amazing things!",
  "A small act of kindness can make a big difference.",
  "Believe in yourself and your abilities.",
  "Every day is a new opportunity to grow.",
  "Your smile can brighten someone’s day!"
];

// Kindness ideas
const kindnessIdeas = [
  "Invite someone to join your group.",
  "Give a genuine compliment to a classmate.",
  "Help someone who looks lost or confused.",
  "Share your notes with a friend.",
  "Say thank you to your teacher."
];

// Navigation page content
const pages = {
  home: getHomePage,
  about: getAboutPage,
  why: getWhyPage,
  how: getHowPage,
  positivity: getPositivityPage,
  kindness: getKindnessPage
};

// --- Page Generators ---
function getHomePage() {
  return `
    <section class="card">
      <div class="card-title">Find the right words to appreciate your classmates.</div>
      <div class="category-btns">
        ${Object.keys(compliments).map(cat => `<button class="category-btn" data-category="${cat}">${cat}</button>`).join('')}
      </div>
      <div class="compliment-box" id="compliment-box">Select a category and generate a compliment!</div>
      <div class="generator-btns">
        <button class="generator-btn" id="generate-btn">Generate Compliment</button>
        <button class="generator-btn" id="copy-btn">Copy Compliment</button>
      </div>
      <div class="copy-feedback" id="copy-feedback"></div>
    </section>
    <section class="card">
      <div class="card-title">Tips for Giving Compliments</div>
      <ul class="tips-list">
        <li>Be specific</li>
        <li>Be sincere</li>
        <li>Appreciate effort</li>
        <li>Say it naturally</li>
        <li>Compliments can brighten someone’s day</li>
      </ul>
    </section>
  `;
}
function getAboutPage() {
  return `
    <section class="card">
      <div class="card-title">About the Project</div>
      <p>This website helps students express appreciation for their classmates. Giving compliments can improve classroom culture, boost confidence, and make school a more positive place for everyone.</p>
    </section>
  `;
}
function getWhyPage() {
  return `
    <section class="card">
      <div class="card-title">Why Compliments Matter</div>
      <p>Positive communication helps build trust and friendship. Compliments can support mental wellbeing, encourage kindness, and create a welcoming classroom environment.</p>
    </section>
  `;
}
function getHowPage() {
  return `
    <section class="card">
      <div class="card-title">How to Give a Good Compliment</div>
      <ul class="tips-list">
        <li>Notice something specific someone did well</li>
        <li>Speak honestly and from the heart</li>
        <li>Focus on effort, not just results</li>
        <li>Use a friendly tone and smile</li>
        <li>Example: "I noticed you helped organize our group project. That made things easier for everyone!"</li>
      </ul>
    </section>
  `;
}
function getPositivityPage() {
  // Show a random message based on the day
  const day = new Date().getDate();
  const msg = positivityMessages[day % positivityMessages.length];
  return `
    <section class="card">
      <div class="card-title">Daily Positivity</div>
      <div class="compliment-box">${msg}</div>
    </section>
  `;
}
function getKindnessPage() {
  return `
    <section class="card">
      <div class="card-title">Classroom Kindness Ideas</div>
      <ul class="tips-list">
        ${kindnessIdeas.map(idea => `<li>${idea}</li>`).join('')}
      </ul>
    </section>
  `;
}

// --- Navigation Logic ---
function renderPage(page) {
  const main = document.getElementById('main-content');
  main.innerHTML = pages[page] ? pages[page]() : pages.home();
  setActiveNav(page);
  if (page === 'home') setupGenerator();
}
function setActiveNav(page) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });
}
// --- Compliment Generator Logic ---
function setupGenerator() {
  let selectedCategory = null;
  let currentCompliment = '';
  // Category button selection
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('selected'));
      this.classList.add('selected');
      selectedCategory = this.dataset.category;
      document.getElementById('compliment-box').textContent = 'Click Generate to get a compliment!';
    });
  });
  // Generate compliment
  document.getElementById('generate-btn').addEventListener('click', function() {
    if (!selectedCategory) {
      document.getElementById('compliment-box').textContent = 'Please select a category first!';
      return;
    }
    const arr = compliments[selectedCategory];
    const idx = Math.floor(Math.random() * arr.length);
    currentCompliment = arr[idx];
    document.getElementById('compliment-box').textContent = '“' + currentCompliment + '”';
    document.getElementById('copy-feedback').textContent = '';
  });
  // Copy compliment
  document.getElementById('copy-btn').addEventListener('click', function() {
    if (!currentCompliment) return;
    navigator.clipboard.writeText(currentCompliment).then(() => {
      const feedback = document.getElementById('copy-feedback');
      feedback.textContent = 'Copied!';
      setTimeout(() => { feedback.textContent = ''; }, 2000);
    });
  });
}
// --- Navigation Event Listeners ---
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      renderPage(this.dataset.page);
    });
  });
  renderPage('home');
});
