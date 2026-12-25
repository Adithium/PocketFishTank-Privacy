// Sends the form without leaving the page. Without JavaScript it posts to Formspree as usual.
const form = document.getElementById("contact");
const status = document.getElementById("status");
const button = form.querySelector("button");

function say(words, kind) {
  status.textContent = words;
  status.className = kind;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.elements.message.value.trim()) {
    say("Please write a message first.", "bad");
    form.elements.message.focus();
    return;
  }
  const data = new FormData(form);
  if (!data.get("email").trim()) data.delete("email");
  button.disabled = true;
  say("Sending…", "");
  try {
    const answer = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (answer.ok) {
      form.reset();
      say("Thank you! Your message has been sent.", "good");
    } else {
      const { errors = [] } = await answer.json().catch(() => ({}));
      const email = errors.some((error) => error.field === "email");
      say(email ? "That email address doesn’t look right. Please check it, or leave it blank."
        : "Sorry, your message couldn’t be sent. Please try again later.", "bad");
    }
  } catch {
    say("Sorry, your message couldn’t be sent. Please check your connection and try again.", "bad");
  } finally {
    button.disabled = false;
  }
});
