// Essay data for the Field Notes popups
const essays = {
  brief: {
    meta: "MAR 2026 · 3 MIN READ",
    title: "The 2 AM brief",
    paragraphs: [
      "The best consumer insights rarely show up in a boardroom deck. They show up at 2 AM in a hostel room when someone is staring at a multi-cooker kettle trying to turn three pantry staples into comfort food.",
      "When you listen to how people actually talk when they're tired, hungry, or rushing before an 11 AM lecture, corporate buzzwords disappear. What's left is honest language—and honest language is where real brand storytelling begins."
    ]
  },
  makeup: {
    meta: "FEB 2026 · 4 MIN READ",
    title: "Makeup is a mood, not a mask",
    paragraphs: [
      "The beauty aisle is an anxiety machine. Fifteen steps, forty serums, and a quiet voice asking if you're doing any of it right. Moodline began with a refusal: what if makeup wasn't about fixing yourself?",
      "The insight was hiding in how people already talk about getting ready. Nobody says 'I'm applying pigment.' They say 'I'm feeling like a main character today.' The mood comes first. The product just follows.",
      "So the products took the names of moods—Don't Talk To Me, First Date, Main Character. You're not choosing a shade. You're choosing who you already are today, and letting your face agree."
    ]
  },
  less: {
    meta: "JAN 2026 · 3 MIN READ",
    title: "Less, but clearer",
    paragraphs: [
      "Most brands add more products because they haven't figured out how to explain the first four. Clarity takes courage because it forces you to decide what you stand for—and what you're willing to leave out.",
      "When a brand's story is sharp, a single sentence does the work of an entire catalog."
    ]
  }
};

// Open Case Study Modals
document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('click', () => {
    const modalId = card.getAttribute('data-modal');
    document.getElementById(modalId).classList.add('active');
  });
});

// Open Essay Modals
document.querySelectorAll('.note-card').forEach(card => {
  card.addEventListener('click', () => {
    const key = card.getAttribute('data-essay');
    const data = essays[key];
    document.getElementById('essayMeta').textContent = data.meta;
    document.getElementById('essayTitle').textContent = data.title;
    document.getElementById('essayBody').innerHTML = data.paragraphs.map(p => `<p>${p}</p>`).join('');
    document.getElementById('essayModal').classList.add('active');
  });
});

// Open Inquiry Form Modal
const inquiryModal = document.getElementById('inquiryModal');
['openInquiryBtn', 'heroInquiryBtn', 'aboutInquiryBtn'].forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    document.getElementById('inquiryFormWrap').classList.remove('hidden');
    document.getElementById('inquirySuccess').classList.add('hidden');
    inquiryModal.classList.add('active');
  });
});

// Close any modal on X or outside click
document.querySelectorAll('.close-modal').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal-overlay').classList.remove('active');
  });
});

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });
});

document.getElementById('doneInquiryBtn').addEventListener('click', () => {
  inquiryModal.classList.remove('active');
});

// Handle Form Submission (will connect to our Node.js backend next!)
document.getElementById('inquiryForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const payload = Object.fromEntries(formData.entries());

  try {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Server not started yet');
  } catch (err) {
    // Fallback if viewing static HTML before starting server.js
    console.log('Saved locally in preview mode:', payload);
  }

  document.getElementById('senderName').textContent = payload.name.split(' ')[0];
  document.getElementById('inquiryFormWrap').classList.add('hidden');
  document.getElementById('inquirySuccess').classList.remove('hidden');
  e.target.reset();

  const toast = document.getElementById('toast');
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 4000);}); 