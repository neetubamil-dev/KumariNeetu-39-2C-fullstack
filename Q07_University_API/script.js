const form = document.querySelector('#search-form');
const countryInput = document.querySelector('#country');
const results = document.querySelector('#results');
const statusElement = document.querySelector('#status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const country = countryInput.value.trim();
  if (!country) return;
  statusElement.textContent = 'Loading universities...';
  results.replaceChildren();
  try {
    const response = await fetch(`http://universities.hipolabs.com/search?country=${encodeURIComponent(country)}`);
    if (!response.ok) throw new Error('Request failed');
    const universities = await response.json();
    statusElement.textContent = `${universities.length} universities found`;
    universities.slice(0, 100).forEach((university, index) => {
      const row = document.createElement('tr');
      const website = university.web_pages?.[0] || '';
      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${university.name}</td>
        <td>${website ? `<a href="${website}" target="_blank">${website}</a>` : '-'}</td>
        <td>${university['state-province'] || '-'}</td>
      `;
      results.appendChild(row);
    });
  } catch (error) {
    statusElement.textContent = 'Could not load universities. Please try again.';
  }
});