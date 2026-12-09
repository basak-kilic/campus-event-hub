// campus-event-hub / app.js
console.log("Campus Event Hub - app.js loaded!");

const API_BASE_URL = "http://localhost:3000/api/events";
let events = [];

const statusMessage = document.querySelector("#status-message");
const eventContainer = document.querySelector("#event-list");
const eventSelect = document.querySelector("#eventSelect");

// ISO DateTime tarihini okunabilir formata çevirir
function formatEventDate(isoString) {
  if (!isoString) return "Date TBA";
  const parsedDate = new Date(isoString);
  if (Number.isNaN(parsedDate.getTime())) return isoString;

  return parsedDate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// index.html dinamik kart listeleme
async function loadEvents() {
  if (statusMessage) statusMessage.textContent = "Loading events...";

  try {
    const response = await fetch(API_BASE_URL);
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const serverError = data && data.error ? data.error : `HTTP ${response.status}`;
      throw new Error(serverError);
    }

    events = Array.isArray(data) ? data : [];
    if (statusMessage) {
      statusMessage.textContent = events.length === 0 ? "No events available yet." : "";
    }

    renderEvents(events);
    populateEventSelect(events);
  } catch (error) {
    console.error("Failed to fetch events:", error);
    if (statusMessage) {
      statusMessage.textContent = `Could not load events (${error.message}). Please check if the server and database are running.`;
    }
  }
}

function renderEvents(eventList = events) {
  if (!eventContainer) return;
  eventContainer.innerHTML = "";

  for (const item of eventList) {
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = item.id;

    const titleEl = document.createElement("h3");
    titleEl.textContent = item.title;

    const dateEl = document.createElement("p");
    dateEl.className = "event-date";
    dateEl.textContent = `Date: ${formatEventDate(item.date)}`;

    const descEl = document.createElement("p");
    descEl.textContent = item.description || "No description provided.";

    card.append(titleEl, dateEl, descEl);
    eventContainer.append(card);
  }
}

// form.html içindeki etkinlik seçim menüsünü veritabanından doldurur
function populateEventSelect(eventList) {
  if (!eventSelect) return;
  eventSelect.innerHTML = '<option value="">-- Choose an event --</option>';

  for (const item of eventList) {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.title} (${formatEventDate(item.date)})`;
    eventSelect.append(option);
  }
}

loadEvents();

// form.html - Yeni Etkinlik Ekleme (POST /api/events)
const createEventForm = document.querySelector("#create-event-form");
const createError = document.querySelector("#create-error");
const createSuccess = document.querySelector("#create-success");

if (createEventForm) {
  createEventForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = document.querySelector("#eventTitle").value.trim();
    const date = document.querySelector("#eventDate").value;
    const description = document.querySelector("#eventDescription").value.trim();

    if (!title || !date) {
      if (createError) createError.textContent = "Title and date are required.";
      if (createSuccess) createSuccess.textContent = "";
      return;
    }

    try {
      const response = await fetch(API_BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          date,
          ...(description ? { description } : {}),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const serverError = data && data.error ? data.error : `HTTP ${response.status}`;
        throw new Error(serverError);
      }

      if (createError) createError.textContent = "";
      if (createSuccess) {
        createSuccess.textContent = `Event "${data.title}" added successfully! Redirecting to Home...`;
      }

      createEventForm.reset();
      await loadEvents();

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } catch (error) {
      console.error("Failed to create event:", error);
      if (createSuccess) createSuccess.textContent = "";
      if (createError) {
        createError.textContent = `Database/Server error: ${error.message}`;
      }
    }
  });
}

// form.html - Katılımcı Kayıt Formu validasyon ve submit kontrolü
const registrationForm = document.querySelector("#registration-form");
const nameInput = document.querySelector("#fullName");
const emailInput = document.querySelector("#email");
const errorMessage = document.querySelector("#form-error");
const successMessage = document.querySelector("#form-success");

if (registrationForm) {
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";

    if (nameVal === "" || emailVal === "") {
      if (errorMessage) errorMessage.textContent = "Please fill in all required fields.";
      if (successMessage) successMessage.textContent = "";
      return;
    }

    if (!emailVal.includes("@") || !emailVal.includes(".")) {
      if (errorMessage) errorMessage.textContent = "Please enter a valid email address.";
      if (successMessage) successMessage.textContent = "";
      return;
    }

    if (errorMessage) errorMessage.textContent = "";
    if (successMessage) {
      successMessage.textContent = "Registration successful! See you at the event.";
    }

    registrationForm.reset();
  });
}

// index.html - Arama filtresi
const searchInput = document.querySelector("#search-input");

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const filteredEvents = events.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        (item.description || "").toLowerCase().includes(query)
    );
    renderEvents(filteredEvents);

    if (statusMessage) {
      statusMessage.textContent =
        filteredEvents.length === 0 ? "No events found matching your search." : "";
    }
  });
}
