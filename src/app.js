const CHAT_STORAGE_KEY = 'cueprint.onboarding.messages'
const EVENTS_STORAGE_KEY = 'cueprint.generated.events'

function loadStoredJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function saveStoredJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function generateMockSchedule(messages) {
  if (!messages.length) return []

  return [
    {
      id: 'evt-1',
      title: 'Morning Focus Block',
      date: 'Monday',
      time: '9:00 AM - 11:00 AM',
      type: 'task',
      notes: 'Dedicated deep work session based on your onboarding priorities.',
    },
    {
      id: 'evt-2',
      title: 'Project Sync',
      date: 'Tuesday',
      time: '1:00 PM - 1:30 PM',
      type: 'event',
      notes: 'Quick sync to keep momentum and align stakeholders.',
    },
    {
      id: 'evt-3',
      title: 'Weekly Planning Review',
      date: 'Friday',
      time: '4:00 PM - 4:30 PM',
      type: 'task',
      notes: 'Wrap up wins and prepare next week’s plan.',
    },
  ]
}

function navigate(path) {
  window.history.pushState({}, '', path)
  render()
}

function renderOnboarding(root) {
  const messages = loadStoredJSON(CHAT_STORAGE_KEY, [])

  root.innerHTML = `
    <main class="page-shell">
      <section class="card onboarding-card">
        <header>
          <h1>Onboarding Chat</h1>
          <p class="subtle">Tell us about your week and we will convert this conversation into a starter schedule.</p>
        </header>

        <section class="instructions">
          <h2>How it works</h2>
          <ul>
            <li>Share your priorities, working hours, and recurring commitments.</li>
            <li>Add as many messages as needed — your chat is saved automatically.</li>
            <li>Press “Generate my schedule” when you are ready to create your first plan.</li>
          </ul>
        </section>

        <section class="message-list" id="message-list" aria-live="polite"></section>

        <form class="composer" id="composer">
          <label for="message">Your message</label>
          <div class="composer-row">
            <input
              id="message"
              placeholder="Example: I want two focus blocks before lunch each day."
            />
            <button type="submit">Send</button>
          </div>
        </form>

        <button class="generate-button" id="generate-btn" ${messages.length ? '' : 'disabled'}>
          Generate my schedule
        </button>
      </section>
    </main>
  `

  const messageList = document.getElementById('message-list')
  if (!messages.length) {
    messageList.innerHTML = `
      <div class="empty-state">
        <p>No messages yet.</p>
        <p>Start by sharing your ideal workweek, meetings, and focus goals.</p>
      </div>
    `
  } else {
    messageList.innerHTML = messages
      .map(
        (message) => `
        <article class="message-item">
          <p>${message.text}</p>
          <time datetime="${message.createdAt}">${new Date(message.createdAt).toLocaleString()}</time>
        </article>
      `,
      )
      .join('')
  }

  document.getElementById('composer').addEventListener('submit', (event) => {
    event.preventDefault()
    const input = document.getElementById('message')
    const text = input.value.trim()

    if (!text) return

    const nextMessages = [
      ...messages,
      { id: crypto.randomUUID(), text, createdAt: new Date().toISOString() },
    ]
    saveStoredJSON(CHAT_STORAGE_KEY, nextMessages)
    render()
  })

  document.getElementById('generate-btn').addEventListener('click', () => {
    const schedule = generateMockSchedule(loadStoredJSON(CHAT_STORAGE_KEY, []))
    saveStoredJSON(EVENTS_STORAGE_KEY, schedule)
    navigate('/calendar')
  })
}

function renderCalendar(root) {
  const events = loadStoredJSON(EVENTS_STORAGE_KEY, [])

  root.innerHTML = `
    <main class="page-shell">
      <section class="card calendar-card">
        <header>
          <h1>Your Calendar</h1>
          <p class="subtle">This is your generated mock schedule based on onboarding chat inputs.</p>
        </header>
        <section id="calendar-content"></section>
        <button class="back-link" id="back-btn">← Back to onboarding chat</button>
      </section>
    </main>
  `

  const content = document.getElementById('calendar-content')
  if (!events.length) {
    content.innerHTML = `
      <div class="empty-state">
        <p>No generated schedule yet.</p>
        <p>Go to onboarding, send a few messages, and click “Generate my schedule.”</p>
      </div>
    `
  } else {
    content.innerHTML = `
      <ul class="event-list">
        ${events
          .map(
            (event) => `
          <li class="event-item">
            <h2>${event.title}</h2>
            <p><strong>${event.date}</strong> · ${event.time}</p>
            <p class="event-type">${event.type.toUpperCase()}</p>
            <p>${event.notes}</p>
          </li>
        `,
          )
          .join('')}
      </ul>
    `
  }

  document.getElementById('back-btn').addEventListener('click', () => navigate('/onboarding'))
}

function render() {
  const root = document.getElementById('app')
  const path = window.location.pathname

  if (path === '/calendar') {
    renderCalendar(root)
    return
  }

  if (path !== '/onboarding') {
    window.history.replaceState({}, '', '/onboarding')
  }

  renderOnboarding(root)
}

window.addEventListener('popstate', render)
render()
