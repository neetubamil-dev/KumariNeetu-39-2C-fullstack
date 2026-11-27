const jokeElement = document.querySelector('#joke');
const button = document.querySelector('#new-joke');

async function getJoke() {
  jokeElement.textContent = 'Loading joke...';
  try {
    const response = await fetch('https://official-joke-api.appspot.com/random_joke');
    if (!response.ok) throw new Error('Joke request failed');
    const joke = await response.json();
    jokeElement.innerHTML = `<strong>${joke.setup}</strong><br>${joke.punchline}`;
  } catch (error) {
    jokeElement.textContent = 'Could not load a joke. Please try again.';
  }
}

button.addEventListener('click', getJoke);
getJoke();