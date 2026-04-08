const destinations = [
  {
    name: 'Maldives',
    type: 'beach',
    pricePerNight: 420,
    region: 'Indian Ocean',
    img: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Kyoto',
    type: 'culture',
    pricePerNight: 280,
    region: 'Japan',
    img: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Barcelona',
    type: 'city',
    pricePerNight: 260,
    region: 'Spain',
    img: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Banff',
    type: 'nature',
    pricePerNight: 310,
    region: 'Canada',
    img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Santorini',
    type: 'beach',
    pricePerNight: 390,
    region: 'Greece',
    img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Dubai',
    type: 'city',
    pricePerNight: 350,
    region: 'UAE',
    img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80',
  },
];

const experiences = [
  'Sunrise yacht cruise with private chef',
  'Guided old-town architecture walk',
  'Mountain helicopter panorama tour',
  'Farm-to-table dining with local hosts',
  'Night photography and stargazing session',
];

const grid = document.getElementById('destinationGrid');
const chips = document.querySelectorAll('.chip');
const destinationSelect = document.getElementById('destinationSelect');
const bookDestination = document.getElementById('bookDestination');
const plannerForm = document.getElementById('plannerForm');
const bookingForm = document.getElementById('bookingForm');
const estimateEl = document.getElementById('estimate');
const breakdownEl = document.getElementById('breakdown');
const timeline = document.getElementById('timeline');
const themeToggle = document.getElementById('themeToggle');

function renderDestinations(filter = 'all') {
  const filtered = destinations.filter((d) => filter === 'all' || d.type === filter);
  grid.innerHTML = filtered
    .map(
      (d) => `
      <article class="card">
        <img src="${d.img}" alt="${d.name}" loading="lazy" />
        <div class="card-body">
          <h3>${d.name}</h3>
          <p class="meta">${d.region} · ${d.type}</p>
          <strong>From $${d.pricePerNight}/night</strong>
        </div>
      </article>
    `
    )
    .join('');
}

function populateDestinations() {
  [destinationSelect, bookDestination].forEach((select) => {
    select.innerHTML = destinations
      .map((d) => `<option value="${d.name}">${d.name} ($${d.pricePerNight}/night)</option>`)
      .join('');
  });
}

function renderTimeline() {
  timeline.innerHTML = experiences
    .map(
      (item) => `
      <article class="event">
        <div class="dot"></div>
        <div>${item}</div>
      </article>
    `
    )
    .join('');
}

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    renderDestinations(chip.dataset.filter);
  });
});

plannerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const destinationName = destinationSelect.value;
  const nights = Number(document.getElementById('nights').value);
  const travelers = Number(document.getElementById('travelers').value);
  const picked = destinations.find((d) => d.name === destinationName);
  const selectedExtras = [...plannerForm.querySelectorAll('input[type="checkbox"]:checked')].map((c) => c.value);

  const extrasMap = {
    wellness: 240,
    food: 180,
    adventure: 300,
    photography: 150,
  };

  const stay = picked.pricePerNight * nights;
  const extras = selectedExtras.reduce((sum, key) => sum + extrasMap[key], 0);
  const serviceFee = 90;
  const total = (stay + extras + serviceFee) * travelers;

  estimateEl.textContent = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(total);

  breakdownEl.innerHTML = `
    <li>Base stay: $${stay.toLocaleString()}</li>
    <li>Experiences: $${extras.toLocaleString()}</li>
    <li>Service fee: $${serviceFee.toLocaleString()}</li>
    <li>Travelers multiplier: x${travelers}</li>
  `;
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const date = document.getElementById('date').value;
  const destination = bookDestination.value;
  const confirmation = document.getElementById('confirmation');

  if (!name || !date) {
    confirmation.textContent = 'Please provide all required details.';
    confirmation.style.color = '#e5484d';
    return;
  }

  confirmation.style.color = '#13a35b';
  confirmation.textContent = `Thanks ${name}! Your ${destination} reservation for ${date} has been submitted.`;
  bookingForm.reset();
});

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
});

renderDestinations();
populateDestinations();
renderTimeline();
