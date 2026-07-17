let selectedRating = 0;
const stars = document.querySelectorAll('.star');

stars.forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.getAttribute('data-value'));
    stars.forEach(s => s.classList.remove('selected'));
    for (let i = 0; i < selectedRating; i++) {
      stars[i].classList.add('selected');
    }
  });
});
function submitRating() {
  const username = document.getElementById('username').value.trim();
  const experience = document.getElementById('experience').value.trim();
  const messageBox = document.getElementById('messageBox');
  if (!username || selectedRating === 0 || !experience) {
    messageBox.style.color = 'red';
    messageBox.textContent = 'Please fill out all fields and select a rating.';
    return;
  }

  // Simulate form submission
  messageBox.style.color = 'green';
  messageBox.textContent = `Thank you, ${username}! You rated us ${selectedRating} star(s).`;

  // Reset form
  document.getElementById('username').value = '';
  document.getElementById('experience').value = '';
  stars.forEach(s => s.classList.remove('selected'));
  selectedRating = 0;
}
input.addEventListener('input', () => {
  let words = input.value.trim().split(/\s+/);
  if (words.length > 50) {
    words = words.slice(0, 50);
    input.value = words.join(" ");
  }
});