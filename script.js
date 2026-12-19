const image = {
  music: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
  tech: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
  art: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=80",
  food: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
  startup: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
  dance: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80"
};

let events = [
  {id:1,title:"Neon Nights Music Festival",category:"Music",date:"2027-01-18",time:"18:30",venue:"Island Grounds, Chennai",price:799,description:"An electric evening of live performances, brilliant lights and unforgettable music. Bring your friends and enjoy a night full of energy.",image:image.music,featured:true},
  {id:2,title:"FutureTech Summit 2027",category:"Technology",date:"2027-01-24",time:"09:30",venue:"Chennai Trade Centre",price:499,description:"Meet builders, designers and innovators. Explore emerging technology, practical sessions and ideas shaping tomorrow.",image:image.tech,featured:true},
  {id:3,title:"The Art of Being Human",category:"Art",date:"2027-02-02",time:"11:00",venue:"DakshinaChitra, Chennai",price:250,description:"A thoughtfully curated celebration of creativity, independent artists, visual storytelling and hands-on workshops.",image:image.art,featured:true},
  {id:4,title:"Taste of Chennai Food Walk",category:"Food",date:"2027-02-08",time:"16:00",venue:"Mylapore, Chennai",price:399,description:"Discover local flavours, family-run favourites and stories behind much-loved dishes on a guided food experience.",image:image.food,featured:false},
  {id:5,title:"Creators & Founders Meetup",category:"Technology",date:"2027-02-14",time:"10:00",venue:"The Hive, Anna Nagar",price:0,description:"A relaxed community meetup for people building ideas. Share your work, exchange feedback and meet collaborators.",image:image.startup,featured:false},
  {id:6,title:"Sunset Dance Social",category:"Music",date:"2027-02-21",time:"17:00",venue:"Elliot's Beach, Chennai",price:299,description:"Move to great music, meet new people and enjoy a cheerful sunset gathering by the coast.",image:image.dance,featured:false}
];
let activeCategory = "All", searchTerm = "", savedOnly = false;
let saved = new Set(JSON.parse(localStorage.getItem("evently-saved") || "[]"));
let toastTimer;

const $ = (selector) => document.querySelector(selector);
const grid = $("#eventGrid");
const formatDate = (value) => new Date(value + "T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
const money = (value) => value === 0 ? "Free" : `₹${Number(value).toLocaleString("en-IN")}`;

function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function persistSaved() {
  localStorage.setItem("evently-saved", JSON.stringify([...saved]));
  $("#savedCount").textContent = saved.size;
}
function renderEvents() {
  let list = events.filter(event => (activeCategory === "All" || event.category === activeCategory)
    && (event.title + " " + event.venue + " " + event.category).toLowerCase().includes(searchTerm)
    && (!savedOnly || saved.has(event.id)));
  const sort = $("#sortSelect").value;
  if (sort === "date") list.sort((a,b) => a.date.localeCompare(b.date));
  if (sort === "price-low") list.sort((a,b) => a.price-b.price);
  if (sort === "featured") list.sort((a,b) => Number(b.featured)-Number(a.featured));
  $("#resultsCount").textContent = `Showing ${list.length} event${list.length === 1 ? "" : "s"}`;
  $("#emptyState").classList.toggle("hidden", list.length !== 0);
  grid.innerHTML = list.map(event => `
    <article class="event-card" data-id="${event.id}" tabindex="0" aria-label="View ${escapeHtml(event.title)}">
      <div class="event-cover" style="background-image:url('${event.image}')">
        <span class="event-category">${escapeHtml(event.category)}</span>
        <button class="save-btn ${saved.has(event.id) ? "saved" : ""}" data-save="${event.id}" aria-label="${saved.has(event.id) ? "Remove saved event" : "Save event"}">${saved.has(event.id) ? "♥" : "♡"}</button>
      </div>
      <div class="event-info"><div class="event-date">${formatDate(event.date).toUpperCase()} · ${event.time}</div>
        <h3>${escapeHtml(event.title)}</h3><div class="event-location">⌖ ${escapeHtml(event.venue)}</div>
        <div class="event-foot"><span class="event-price">${money(event.price)} <small>/ person</small></span><span class="view-link">View details ↗</span></div>
      </div>
    </article>`).join("");
  persistSaved();
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function openEvent(id) {
  const event = events.find(item => item.id === id); if (!event) return;
  $("#modalVisual").style.backgroundImage = `url('${event.image}')`;
  $("#modalCategory").textContent = event.category;
  $("#modalTitle").textContent = event.title;
  $("#modalDescription").textContent = event.description;
  $("#modalMeta").innerHTML = `<span>▣ &nbsp;${formatDate(event.date)}</span><span>◷ &nbsp;${event.time}</span><span>⌖ &nbsp;${escapeHtml(event.venue)}</span><span>♧ &nbsp;Open to everyone</span>`;
  $("#modalPrice").textContent = money(event.price);
  $("#bookButton").onclick = () => { $("#eventModal").classList.add("hidden"); showToast(event.price === 0 ? "You're on the list! (Demo booking)" : "Ticket reserved! (Demo booking)"); };
  $("#eventModal").classList.remove("hidden");
}
function openCreate() {
  $("#createForm").reset();
  const date = new Date(); date.setDate(date.getDate()+1);
  $("#createForm").elements.date.min = date.toISOString().slice(0,10);
  $("#createModal").classList.remove("hidden");
}
function closeModal(modal) { modal.classList.add("hidden"); }

$("#filterGroup").addEventListener("click", e => {
  const button = e.target.closest("[data-category]"); if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("selected", chip === button));
  renderEvents();
});
$("#searchInput").addEventListener("input", e => { searchTerm = e.target.value.trim().toLowerCase(); renderEvents(); });
$("#sortSelect").addEventListener("change", renderEvents);
$("#savedOnly").addEventListener("click", () => {
  savedOnly = !savedOnly; $("#savedOnly").style.opacity = savedOnly ? "1" : ".7"; renderEvents();
});
grid.addEventListener("click", e => {
  const saveButton = e.target.closest("[data-save]");
  if (saveButton) {
    const id = Number(saveButton.dataset.save);
    saved.has(id) ? saved.delete(id) : saved.add(id);
    persistSaved(); renderEvents(); showToast(saved.has(id) ? "Event added to saved list" : "Event removed from saved list"); return;
  }
  const card = e.target.closest("[data-id]"); if (card) openEvent(Number(card.dataset.id));
});
grid.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".event-card")) openEvent(Number(e.target.dataset.id)); });
document.querySelectorAll(".create-open").forEach(button => button.addEventListener("click", openCreate));
document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => closeModal(button.closest(".modal-backdrop"))));
document.querySelectorAll(".modal-backdrop").forEach(backdrop => backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(backdrop); }));
document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll(".modal-backdrop").forEach(closeModal); });
$("#createForm").addEventListener("submit", e => {
  e.preventDefault(); const data = new FormData(e.currentTarget);
  const newEvent = {id:Date.now(),title:data.get("name").trim(),category:data.get("category"),date:data.get("date"),time:data.get("time"),venue:data.get("venue").trim(),price:Number(data.get("price")),description:data.get("description").trim(),image:image[data.get("category").toLowerCase()] || image.art,featured:true};
  events.unshift(newEvent); activeCategory = "All"; searchTerm = ""; savedOnly = false;
  $("#searchInput").value = ""; document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("selected",chip.dataset.category === "All"));
  closeModal($("#createModal")); renderEvents(); showToast("Your event has been published!");
  $("#events").scrollIntoView({behavior:"smooth"});
});
$("#resetFilters").addEventListener("click", () => {
  activeCategory = "All"; searchTerm = ""; savedOnly = false; $("#searchInput").value = "";
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("selected",chip.dataset.category === "All")); renderEvents();
});
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark"); const dark = document.body.classList.contains("dark");
  $("#themeToggle").textContent = dark ? "☀" : "☾"; localStorage.setItem("evently-theme",dark ? "dark" : "light");
});
if (localStorage.getItem("evently-theme") === "dark") { document.body.classList.add("dark"); $("#themeToggle").textContent = "☀"; }
$("#menuToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => $("#mainNav").classList.remove("open")));
renderEvents();
