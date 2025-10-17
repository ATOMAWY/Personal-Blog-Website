const posts = [
  {
    id: 1,
    title: "Building a Responsive Grid with Bootstrap",
    category: "Tech",
    date: "2025-09-01",
    image: "Images/boostrap.webp",
    description:
      "Learn how to compose a flexible, accessible grid using Bootstrap utilities and components.",
  },
  {
    id: 2,
    title: "Weekend in Kyoto: Temples and Tea",
    category: "Travel",
    date: "2025-08-22",
    image: "Images/kyoto.webp",
    description:
      "A slow travel itinerary for Kyoto focusing on gardens, matcha spots, and hidden alleys.",
  },
  {
    id: 3,
    title: "Sourdough Pizza at Home",
    category: "Food",
    date: "2025-08-10",
    image: "Images/pizza.jpg",
    description:
      "From starter to stone: a concise guide to crisp sourdough pizza in a regular oven.",
  },
  {
    id: 4,
    title: "TypeScript Tips for Safer React",
    category: "Tech",
    date: "2025-07-15",
    image: "Images/typescript.webp",
    description:
      "Practical patterns to avoid 'any', model domain data, and tame component props.",
  },
  {
    id: 5,
    title: "Cairo Street Food Guide",
    category: "Food",
    date: "2025-07-01",
    image: "Images/koshary cairo food.jpg",
    description:
      "Budget-friendly bites and where to find the best koshary and ta'ameya.",
  },
  {
    id: 6,
    title: "Hiking the Dolomites: What to Pack",
    category: "Travel",
    date: "2025-06-12",
    image: "Images/hiking in mountian.jpeg",
    description:
      "Lightweight gear checklist and route ideas for a three-day Dolomites escape.",
  },
  {
    id: 7,
    title: "Deploying a Static Blog to Netlify",
    category: "Tech",
    date: "2025-05-30",
    image: "Images/coding on laptop.jpg",
    description:
      "Connect your repo, set build command, and enable previews with a few clicks.",
  },
  {
    id: 8,
    title: "Moroccan Tagine Basics",
    category: "Food",
    date: "2025-05-15",
    image: "Images/morrocan food.jpg",
    description:
      "Spices, low heat, and preserved lemon—foundations of a comforting tagine.",
  },
];

const state = {
  category: "All",
  search: "",
  page: 1,
  perPage: 6,
};

const gridEl = document.getElementById("postsGrid");
const pageIndicatorEl = document.getElementById("pageIndicator");
const resultsCountEl = document.getElementById("resultsCount");

function formatDate(iso){
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {year: "numeric", month: "short", day: "2-digit"});
}

function getFiltered(){
  const byCategory = state.category === "All" ? posts : posts.filter(p => p.category === state.category);
  const term = state.search.trim().toLowerCase();
  const bySearch = term ? byCategory.filter(p => p.title.toLowerCase().includes(term)) : byCategory;
  return bySearch;
}

function paginate(items){
  const start = (state.page - 1) * state.perPage;
  return items.slice(start, start + state.perPage);
}

function render(){
  const filtered = getFiltered();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
  if(state.page > totalPages){ state.page = totalPages; }

  resultsCountEl.textContent = `${filtered.length} posts`;
  pageIndicatorEl.textContent = `${state.page} / ${totalPages}`;

  const pageItems = paginate(filtered);
  gridEl.innerHTML = pageItems.map(post => `
    <div class="col-12 col-sm-6 col-lg-4">
      <article class="card h-100 post-card">
        <img class="card-img-top post-image" src="${post.image}" alt="${post.title}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge bg-primary-subtle text-primary-emphasis border tag">
              <i class="fa-solid fa-tag me-1"></i>${post.category}
            </span>
            <span class="text-muted small"><i class="fa-regular fa-calendar me-1"></i>${formatDate(post.date)}</span>
          </div>
          <h2 class="h6">${post.title}</h2>
          <p class="text-muted small flex-grow-1">${post.description}</p>
          <a href="#" class="stretched-link text-decoration-none"><i class="fa-solid fa-arrow-right me-1"></i>Read more</a>
        </div>
      </article>
    </div>
  `).join("");

  document.getElementById("prevBtn").disabled = state.page <= 1;
  document.getElementById("nextBtn").disabled = state.page >= totalPages;
}

document.querySelectorAll('.category-btn').forEach(btn =>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.category-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    state.category = btn.dataset.category;
    state.page = 1;
    render();
  });
});

document.getElementById('searchInput').addEventListener('input', (e)=>{
  state.search = e.target.value;
  state.page = 1;
  render();
});

document.getElementById('perPageSelect').addEventListener('change', (e)=>{
  state.perPage = parseInt(e.target.value, 10);
  state.page = 1;
  render();
});

document.getElementById('prevBtn').addEventListener('click', ()=>{
  if(state.page > 1){ state.page -= 1; render(); }
});

document.getElementById('nextBtn').addEventListener('click', ()=>{
  state.page += 1; render();
});

render();

