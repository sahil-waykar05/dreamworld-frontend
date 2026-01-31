// TRIPS DATA
const trips = [
  { city: "Paris", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=60" },
  { city: "Dubai", img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=600&q=60" },
  { city: "Bali", img: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=60" },
  { city: "Goa", img: "https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=600&q=60" },
  { city: "Manali", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=600&q=60" },
  { city: "Tokyo", img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=600&q=60" },
  { city: "New York", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=60" }
];

const container = document.getElementById("tripCards");

// CREATE CARDS
trips.forEach(t => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${t.img}" alt="${t.city}">
    <h3>${t.city}</h3>
  `;
  container.appendChild(card);
});

// SEARCH
document.getElementById("searchInput").onkeyup = e => {
  const val = e.target.value.toLowerCase();
  document.querySelectorAll(".card").forEach(c => {
    c.style.display = c.innerText.toLowerCase().includes(val) ? "block" : "none";
  });
};

// THEME TOGGLE
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("light-mode");
};

// LOGIN MODAL
const modal = document.getElementById("loginModal");
document.getElementById("signBtn").onclick = () => modal.style.display = "flex";
document.getElementById("closeBtn").onclick = () => modal.style.display = "none";