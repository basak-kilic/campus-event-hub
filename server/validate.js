function validateEvent({ title, date } = {}) {
  if (!title || title.trim() === "") return "Title is required";
  if (!date) return "Date is required";
  if (isNaN(new Date(date).getTime())) return "Date is not valid";
  return null;
}

module.exports = { validateEvent };
