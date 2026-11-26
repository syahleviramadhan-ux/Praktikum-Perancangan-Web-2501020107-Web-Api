const hasil = document.getElementById("hasil");
const status = document.getElementById("status");
const form = document.getElementById("form-cari");
const input = document.getElementById("input-cari");

const BASE_URL = "https://dummyjson.com/recipes";

// Mencegah teks dari API dibaca sebagai HTML
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function tampilkanResep(resepList) {
  if (resepList.length === 0) {
    hasil.innerHTML = "";
    status.textContent = "Resep tidak ditemukan.";
    return;
  }

  status.textContent = `Menampilkan ${resepList.length} resep`;

  hasil.innerHTML = resepList
    .map(
      (r) => `
      <article class="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
        <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}"
             class="h-48 w-full object-cover" loading="lazy" />
        <div class="p-4 flex flex-col flex-1">
          <h2 class="text-lg font-bold">${escapeHtml(r.name)}</h2>
          <p class="text-sm text-slate-500 mt-1">
            ${escapeHtml(r.cuisine)} • ${escapeHtml(r.difficulty)}
          </p>

          <div class="flex flex-wrap gap-2 mt-3 text-xs">
            <span class="bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
              ⏱ ${r.prepTimeMinutes + r.cookTimeMinutes} menit
            </span>
            <span class="bg-green-100 text-green-700 px-2 py-1 rounded-full">
              🔥 ${r.caloriesPerServing} kkal
            </span>
            <span class="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
              ⭐ ${r.rating}
            </span>
          </div>

          <p class="text-sm mt-3 text-slate-600">
            <span class="font-semibold">Bahan:</span>
            ${escapeHtml(r.ingredients.slice(0, 4).join(", "))}...
          </p>
        </div>
      </article>`
    )
    .join("");
}

async function getData(kataKunci = "") {
  const url = kataKunci
    ? `${BASE_URL}/search?q=${encodeURIComponent(kataKunci)}`
    : `${BASE_URL}?limit=12`;

  status.textContent = "Memuat data...";
  hasil.innerHTML = "";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
    tampilkanResep(result.recipes);
  } catch (error) {
    console.error(error.message);
    status.textContent = "Gagal mengambil data. Coba lagi nanti.";
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  getData(input.value.trim());
});

getData();
