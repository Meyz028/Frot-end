const API_URL = 'https://randomuser.me/api/?nat=us,gb,au,ca,nz,ie';

const btn = document.getElementById('loadBtn');
const statusEl = document.getElementById('status');
const table = document.getElementById('userTable');

function showUser(user) {
  const img = document.getElementById('picture');
  img.innerHTML = '';
  const photo = document.createElement('img');
  photo.src = user.picture.large;
  photo.alt = 'User picture';
  img.appendChild(photo);

  document.getElementById('cell').textContent = user.cell;
  document.getElementById('city').textContent = user.location.city;
  document.getElementById('country').textContent = user.location.country;
  document.getElementById('postcode').textContent = user.location.postcode;
  table.hidden = false;
}

function loadUser() {
  btn.disabled = true;
  statusEl.textContent = 'Завантаження...';
  statusEl.style.color = '#666';

  fetch(API_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Помилка HTTP: ' + response.status);
      }
      return response.json();           // JSON -> об'єкт JavaScript
    })
    .then((data) => {
      showUser(data.results[0]);
      statusEl.textContent = '';
    })
    .catch((error) => {
      statusEl.style.color = '#c0392b';
      statusEl.textContent = 'Не вдалося отримати дані: ' + error.message;
    })
    .finally(() => {
      btn.disabled = false;
    });
}

btn.addEventListener('click', loadUser);
