// Unga number inga podunga: country code 91 + 10 digits (space, + venam)
const CALL_NUMBER = "917305574888";
const WHATSAPP_NUMBER = "917305574888";

const businesses = [
  ["https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?auto=format&fit=crop&w=800&q=70", "Independent Houses", "Land, planning, construction and sale of individual houses."],
  ["https://images.pexels.com/photos/2497637/pexels-photo-2497637.jpeg?auto=compress&w=800", "Apartments", "Residential projects with modern amenities and planned infrastructure."],
  ["https://images.pexels.com/photos/732547/pexels-photo-732547.jpeg?auto=compress&w=800", "Land Acquisition", "Identifying, evaluating and acquiring land for future development."],
  ["https://images.unsplash.com/photo-1722487631997-cf1e0f92c2c4?auto=format&fit=crop&w=800&q=70", "Property Sales", "Marketing and sale of completed and approved residential properties."]
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
document.documentElement.classList.add("js");

function toast(text) {
  $("#toast").textContent = text;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 3000);
}
const ready = n => /^\d{11,15}$/.test(n);
const waLink = msg => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

// Cards + dropdown
businesses.forEach(([image, title, text]) => {
  $("#cards").insertAdjacentHTML("beforeend",
    `<article class="card reveal" tabindex="0" data-type="${title}"><div class="photo"><img src="${image}" alt="${title}" loading="lazy"></div><h3>${title}</h3><p>${text}</p></article>`);
  $("#type").add(new Option(title));
});

// Completed projects gallery
for (let i = 1; i <= 6; i++) {
  $("#gallery").insertAdjacentHTML("beforeend",
    `<button class="shot reveal" type="button"><img src="project${i}.jpg" alt="Completed project ${i}" loading="lazy"><span>Completed Project ${i}</span></button>`);
}
$$(".shot").forEach(b => b.addEventListener("click", () => {
  const img = b.querySelector("img");
  $("#big").src = img.src;
  $("#big").alt = img.alt;
  $("#viewer").showModal();
}));
$("#viewer").addEventListener("click", e => { if (e.target.id !== "big") $("#viewer").close(); });

// Card / button click -> enquiry form
$$("[data-type]").forEach(el => {
  const go = () => { $("#type").value = el.dataset.type; $("#contact").scrollIntoView(); };
  el.addEventListener("click", e => { e.preventDefault(); go(); });
  el.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
});

// Direct call and WhatsApp
function wire(selector, number, url) {
  $$(selector).forEach(a => {
    if (ready(number)) a.href = url;
    else { a.href = "#"; a.onclick = e => { e.preventDefault(); toast("index.js la unga phone number add pannunga"); }; }
  });
}
wire(".call", CALL_NUMBER, `tel:+${CALL_NUMBER}`);
wire(".wa", WHATSAPP_NUMBER, waLink("Hello Kuppammal Properties, I would like to enquire."));

$("#form").addEventListener("submit", e => {
  e.preventDefault();
  if (!ready(WHATSAPP_NUMBER)) return toast("index.js la WhatsApp number add pannunga");
  const d = Object.fromEntries(new FormData(e.target));
  location.href = waLink(`New enquiry\nName: ${d.name}\nPhone: ${d.phone}\nAbout: ${d.type}\nMessage: ${d.msg}`);
});

// Mobile menu
const setMenu = open => { $("#nav").classList.toggle("open", open); $("#menu").setAttribute("aria-expanded", open); };
$("#menu").onclick = () => setMenu(!$("#nav").classList.contains("open"));
$$("#nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));

// Scroll animations + active menu
const reveal = new IntersectionObserver(list => list.forEach(x => x.isIntersecting && x.target.classList.add("show")), { threshold: .15 });
$$(".reveal").forEach(el => reveal.observe(el));
const spy = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) $$("#nav a:not(.btn)").forEach(a => a.classList.toggle("active", a.hash === "#" + x.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("section").forEach(s => spy.observe(s));

// Hero image 3D tilt on mouse hover
const art = $("#art");
art.addEventListener("pointermove", e => {
  const r = art.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  art.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
});
art.addEventListener("pointerleave", () => art.style.transform = "");
$("#year").textContent = new Date().getFullYear();