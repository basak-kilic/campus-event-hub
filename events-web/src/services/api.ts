
const BASE = import.meta.env.VITE_API_URL;

// User type
export interface User {
  id: number;
  name: string;
  email: string;
}

// Event response type
export interface Event {
  id: number;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  capacity: number;
  registered: number;
  description: string | null;
  organizerId: number | null;
  createdAt: string;
  user?: User | null;
}

// Event creation and update type
export interface EventInput {
  title: string;
  date: string;
  category?: string;
  time?: string;
  location?: string;
  organizer?: string;
  capacity?: number | string | null;
  registered?: number | string;
  description?: string;
}

// Authentication response types
export interface LoginResponse {
  token: string;
  name: string;
}

export interface RegisterResponse {
  id: number;
  name: string;
}

// API error type
interface ApiError {
  error?: string;
}

// Event ID type
type EventId = number | string;

// Generic API request
async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("token");

  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const res = await fetch(BASE + path, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const body: ApiError = await res.json().catch(() => ({}));
    throw new Error(body?.error || "HTTP " + res.status);
  }

  return res.json() as Promise<T>;
}

// Get all events
export const getEvents = (): Promise<Event[]> =>
  request<Event[]>("/events");

// Get a single event
export const getEvent = (id: EventId): Promise<Event> =>
  request<Event>("/events/" + id);

// Create an event
export const createEvent = (data: EventInput): Promise<Event> =>
  request<Event>("/events", {
    method: "POST",
    body: JSON.stringify(data),
  });

// Update an event
export const updateEvent = (
  id: EventId,
  data: EventInput
): Promise<Event> =>
  request<Event>("/events/" + id, {
    method: "PUT",
    body: JSON.stringify(data),
  });

// Delete an event
export const deleteEvent = async (
  id: EventId
): Promise<null> => {
  const token = localStorage.getItem("token");

  const res = await fetch(BASE + "/events/" + id, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!res.ok) {
    const body: ApiError = await res.json().catch(() => ({}));
    throw new Error(body?.error || "HTTP " + res.status);
  }

  return null;
};
