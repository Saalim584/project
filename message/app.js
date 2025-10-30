(function () {
  const form = document.getElementById('message-form');
  const messageInput = document.getElementById('message');
  const messageContent = document.getElementById('message-content');
  const feedback = document.getElementById('feedback');

  if (!form || !messageInput || !feedback || !messageContent) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const messageValue = messageInput.value.trim();

    if (messageValue === "") {
      feedback.textContent = "Please enter a message!";
      feedback.classList.add('show');
      setTimeout(() => feedback.classList.remove('show'), 4000);
      return;
    }

    messageContent.textContent = messageValue;
    messageInput.value = "";
  });

  messageInput.addEventListener('input', () => {
    feedback.classList.remove('show');
  });
})();
