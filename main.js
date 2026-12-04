/**
 * CEN227 İnternet Programcılığı - Vize Projesi
 * Yemek Tarifleri Portalı - Temel JavaScript (main.js)
 */

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=800&q=80";

document.addEventListener("DOMContentLoaded", () => {
  const path = window.location.pathname.toLowerCase();

  if (path.endsWith("detail.html")) {
    initDetailPage();
  } else if (path.endsWith("form.html")) {
    initFormPage();
  } else if (path.endsWith("table.html")) {
    initTablePage();
  } else {
    initListPage();
  }
});

// HTML karakterlerini güvenli metne çevirir
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

// Varsayılan tariflere sıfırlama butonu bağlantısı
function setupResetButton() {
  const resetBtn = document.getElementById("reset-btn");
  if (!resetBtn) return;

  resetBtn.addEventListener("click", () => {
    if (confirm("Varsayılan tarifleri geri yüklemek istediğinize emin misiniz?")) {
      resetRecipesToDefault();
      window.location.reload();
    }
  });
}

/* ==========================================================
   1. LİSTE SAYFASI (index.html)
   ========================================================== */
function initListPage() {
  const grid = document.getElementById("recipe-grid");
  const searchInput = document.getElementById("search-input");
  const chipButtons = document.querySelectorAll(".chip-btn");
  const countBadge = document.getElementById("recipe-count");

  if (!grid) return;

  let currentCategory = "all";
  let searchQuery = "";

  function render() {
    const allRecipes = getRecipes();
    const filtered = allRecipes.filter((recipe) => {
      const matchCat =
        currentCategory === "all" ||
        recipe.category.toLowerCase() === currentCategory.toLowerCase();
      const q = searchQuery.toLowerCase();
      const matchText =
        recipe.name.toLowerCase().includes(q) ||
        (recipe.description || "").toLowerCase().includes(q);
      return matchCat && matchText;
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} tarif listeleniyor`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-box">
          <h3>Uygun tarif bulunamadı.</h3>
          <p>Arama terimini değiştirebilir veya yeni bir tarif ekleyebilirsiniz.</p>
          <div class="empty-actions">
            <a href="form.html" class="btn btn-primary">+ Yeni Tarif Ekle</a>
            <button type="button" id="empty-reset-btn" class="btn btn-secondary">Varsayılanları Yükle</button>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (recipe) => `
      <div class="recipe-card">
        <img src="${escapeHtml(recipe.image || FALLBACK_IMAGE)}" alt="${escapeHtml(recipe.name)}" class="card-img" onerror="this.src='${FALLBACK_IMAGE}'">
        <div class="card-content">
          <span class="card-badge">${escapeHtml(recipe.category)}</span>
          <h3 class="card-title">${escapeHtml(recipe.name)}</h3>
          <p class="card-desc">${escapeHtml(recipe.description || "")}</p>
          <div class="card-meta">
            <span>⏱ ${escapeHtml(recipe.prepTime || "-")}</span>
            <span>🔥 ${escapeHtml(recipe.cookTime || "-")}</span>
            <span>🍽 ${escapeHtml(recipe.servings || "-")}</span>
          </div>
          <div class="card-actions">
            <a href="detail.html?id=${recipe.id}" class="btn btn-primary btn-sm">Tarifi İncele →</a>
            <button type="button" class="btn btn-danger btn-sm delete-btn" data-id="${recipe.id}" data-name="${escapeHtml(recipe.name)}">Sil</button>
          </div>
        </div>
      </div>
    `
      )
      .join("");
  }

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    render();
  });

  chipButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      chipButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      render();
    });
  });

  grid.addEventListener("click", (e) => {
    const delBtn = e.target.closest(".delete-btn");
    if (delBtn) {
      const { id, name } = delBtn.dataset;
      if (confirm(`"${name}" tarifini silmek istediğinize emin misiniz?`)) {
        deleteRecipe(id);
        render();
      }
      return;
    }

    if (e.target.closest("#empty-reset-btn")) {
      resetRecipesToDefault();
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      currentCategory = "all";
      chipButtons.forEach((b) => {
        b.classList.toggle("active", b.dataset.category === "all");
      });
      render();
    }
  });

  setupResetButton();
  render();
}

/* ==========================================================
   2. DETAY SAYFASI (detail.html)
   ========================================================== */
function initDetailPage() {
  const container = document.getElementById("detail-container");
  if (!container) return;

  const recipeId = new URLSearchParams(window.location.search).get("id");
  const recipe = (recipeId && getRecipeById(recipeId)) || getRecipes()[0];

  if (!recipe) {
    container.innerHTML = `
      <div class="empty-box">
        <h2>Tarif Bulunamadı</h2>
        <p>Sistemde kayıtlı tarif yok.</p>
        <div class="empty-actions">
          <a href="index.html" class="btn btn-primary">Tarif Listesine Dön</a>
        </div>
      </div>
    `;
    return;
  }

  document.title = `${recipe.name} | Yemek Tarifleri Portalı`;

  const ingredientsHtml = (recipe.ingredients || [])
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
  const instructionsHtml = (recipe.instructions || [])
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");

  const nutrition = recipe.nutrition || {};

  container.classList.remove("detail-loading");
  container.innerHTML = `
    <div class="detail-card">
      <img src="${escapeHtml(recipe.image || FALLBACK_IMAGE)}" alt="${escapeHtml(recipe.name)}" class="detail-img" onerror="this.src='${FALLBACK_IMAGE}'">
      <div class="detail-body">
        <span class="card-badge">${escapeHtml(recipe.category)}</span>
        <h2 class="detail-title">${escapeHtml(recipe.name)}</h2>
        <p class="detail-subtitle">${escapeHtml(recipe.description || "")}</p>

        <div class="meta-row">
          <div class="meta-box"><span>Hazırlama</span><strong>⏱ ${escapeHtml(recipe.prepTime || "-")}</strong></div>
          <div class="meta-box"><span>Pişirme</span><strong>🔥 ${escapeHtml(recipe.cookTime || "-")}</strong></div>
          <div class="meta-box"><span>Porsiyon</span><strong>🍽 ${escapeHtml(recipe.servings || "-")}</strong></div>
          <div class="meta-box"><span>Zorluk</span><strong>⭐ ${escapeHtml(recipe.difficulty || "Orta")}</strong></div>
        </div>

        <div class="detail-grid">
          <div>
            <div class="section-box">
              <h3 class="section-box-title">Malzemeler</h3>
              <ul class="ingredients-list">${ingredientsHtml}</ul>
            </div>

            <div class="section-box">
              <h3 class="section-box-title">Besin Değerleri (Porsiyon)</h3>
              <div class="nutrition-mini-grid">
                <div class="nutrition-mini-card"><div class="num">${nutrition.calories || 0}</div><div class="unit">Kalori</div></div>
                <div class="nutrition-mini-card"><div class="num">${nutrition.protein || 0}g</div><div class="unit">Protein</div></div>
                <div class="nutrition-mini-card"><div class="num">${nutrition.carbs || 0}g</div><div class="unit">Karb</div></div>
                <div class="nutrition-mini-card"><div class="num">${nutrition.fat || 0}g</div><div class="unit">Yağ</div></div>
              </div>
            </div>
          </div>

          <div class="section-box">
            <h3 class="section-box-title">Hazırlanışı</h3>
            <ol class="instructions-list">${instructionsHtml}</ol>
          </div>
        </div>

        <div class="detail-actions">
          <a href="index.html" class="btn btn-secondary">← Tüm Tarifler</a>
          <a href="table.html" class="btn btn-outline">Besin Tablosu</a>
          <button type="button" id="delete-recipe-btn" class="btn btn-danger">Bu Tarifi Sil</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("delete-recipe-btn")?.addEventListener("click", () => {
    if (confirm(`"${recipe.name}" tarifini silmek istediğinize emin misiniz?`)) {
      deleteRecipe(recipe.id);
      window.location.href = "index.html";
    }
  });
}

/* ==========================================================
   3. FORM SAYFASI (form.html)
   ========================================================== */
function initFormPage() {
  const form = document.getElementById("recipe-form");
  const successAlert = document.getElementById("success-alert");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearFormErrors();

    const nameEl = document.getElementById("name");
    const categoryEl = document.getElementById("category");
    const ingredientsEl = document.getElementById("ingredients");
    const instructionsEl = document.getElementById("instructions");

    const name = nameEl.value.trim();
    const category = categoryEl.value;
    const ingredients = parseLines(ingredientsEl.value);
    const instructions = parseLines(instructionsEl.value);

    let isValid = true;

    if (name.length < 2) {
      showError(nameEl, "name-error", "Lütfen geçerli bir tarif adı giriniz.");
      isValid = false;
    }
    if (!category) {
      showError(categoryEl, "category-error", "Lütfen bir kategori seçiniz.");
      isValid = false;
    }
    if (ingredients.length === 0) {
      showError(ingredientsEl, "ingredients-error", "En az bir malzeme yazınız.");
      isValid = false;
    }
    if (instructions.length === 0) {
      showError(instructionsEl, "instructions-error", "En az bir hazırlanış adımı yazınız.");
      isValid = false;
    }

    const calories = readNumberOrZero("calories");
    const protein = readNumberOrZero("protein");
    const carbs = readNumberOrZero("carbs");
    const fat = readNumberOrZero("fat");

    if (calories < 0 || protein < 0 || carbs < 0 || fat < 0) {
      const errSpan = document.getElementById("nutrition-error");
      if (errSpan) {
        errSpan.textContent = "Besin değerleri 0 veya daha büyük olmalıdır.";
        errSpan.classList.add("show");
      }
      isValid = false;
    }

    if (!isValid) return;

    const description =
      document.getElementById("description").value.trim() ||
      `${category} kategorisinde pratik ev tarifi.`;

    const saved = addRecipe({
      name,
      category,
      prepTime: document.getElementById("prepTime").value.trim() || "15 dk",
      cookTime: document.getElementById("cookTime").value.trim() || "-",
      servings: document.getElementById("servings").value.trim() || "2-4 Kişilik",
      difficulty: document.getElementById("difficulty").value || "Orta",
      image: document.getElementById("image").value.trim() || FALLBACK_IMAGE,
      description,
      ingredients,
      instructions,
      nutrition: { calories, protein, carbs, fat }
    });

    if (successAlert) {
      successAlert.innerHTML = `
        <strong>Kaydedildi!</strong> "${escapeHtml(saved.name)}" tarifi eklendi.
        <div class="form-actions">
          <a href="detail.html?id=${saved.id}" class="btn btn-primary btn-sm">Tarifi Gör →</a>
          <a href="index.html" class="btn btn-secondary btn-sm">Listeye Dön</a>
        </div>
      `;
      successAlert.style.display = "block";
      successAlert.scrollIntoView({ behavior: "smooth" });
    }

    form.reset();
  });
}

function parseLines(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function readNumberOrZero(id) {
  const val = document.getElementById(id)?.value.trim();
  return val ? Number(val) : 0;
}

function showError(inputEl, errorId, message) {
  inputEl.classList.add("error");
  const errorEl = document.getElementById(errorId);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add("show");
  }
}

function clearFormErrors() {
  document.querySelectorAll(".form-control").forEach((el) => el.classList.remove("error"));
  document.querySelectorAll(".error-message").forEach((el) => {
    el.textContent = "";
    el.classList.remove("show");
  });
}

/* ==========================================================
   4. TABLO SAYFASI (table.html)
   ========================================================== */
function initTablePage() {
  const tableBody = document.getElementById("table-body");
  const searchInput = document.getElementById("table-search");
  if (!tableBody) return;

  function updateStats(recipes) {
    const statTotal = document.getElementById("stat-total");
    const statAvgCal = document.getElementById("stat-avg-cal");
    const statTopProtein = document.getElementById("stat-top-protein");
    const statLowestCal = document.getElementById("stat-lowest-cal");

    if (statTotal) statTotal.textContent = recipes.length;

    if (recipes.length === 0) {
      if (statAvgCal) statAvgCal.textContent = "0 kcal";
      if (statTopProtein) statTopProtein.textContent = "-";
      if (statLowestCal) statLowestCal.textContent = "-";
      return;
    }

    const totalCal = recipes.reduce((sum, r) => sum + (Number(r.nutrition?.calories) || 0), 0);
    if (statAvgCal) statAvgCal.textContent = `${Math.round(totalCal / recipes.length)} kcal`;

    const topProtein = [...recipes].sort((a, b) => (b.nutrition?.protein || 0) - (a.nutrition?.protein || 0))[0];
    if (statTopProtein) statTopProtein.textContent = `${topProtein.name} (${topProtein.nutrition?.protein || 0}g)`;

    const lowCal = [...recipes].sort((a, b) => (a.nutrition?.calories || 0) - (b.nutrition?.calories || 0))[0];
    if (statLowestCal) statLowestCal.textContent = `${lowCal.name} (${lowCal.nutrition?.calories || 0} kcal)`;
  }

  function renderTable(query = "") {
    const recipes = getRecipes();
    updateStats(recipes);

    const q = query.toLowerCase();
    const filtered = recipes.filter(
      (r) => r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="9" style="text-align: center; padding: 24px; color: #64748b;">
            Eşleşen tarif bulunamadı.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered
      .map(
        (recipe, index) => `
      <tr>
        <td>${index + 1}</td>
        <td><strong>${escapeHtml(recipe.name)}</strong></td>
        <td><span class="table-cat">${escapeHtml(recipe.category)}</span></td>
        <td>${escapeHtml(recipe.servings || "-")}</td>
        <td><span class="cal-badge">${recipe.nutrition?.calories || 0} kcal</span></td>
        <td>${recipe.nutrition?.protein || 0} g</td>
        <td>${recipe.nutrition?.carbs || 0} g</td>
        <td>${recipe.nutrition?.fat || 0} g</td>
        <td>
          <a href="detail.html?id=${recipe.id}" class="btn btn-primary btn-sm">İncele</a>
          <button type="button" class="btn btn-danger btn-sm delete-btn" data-id="${recipe.id}" data-name="${escapeHtml(recipe.name)}">Sil</button>
        </td>
      </tr>
    `
      )
      .join("");
  }

  searchInput?.addEventListener("input", (e) => renderTable(e.target.value.trim()));

  tableBody.addEventListener("click", (e) => {
    const delBtn = e.target.closest(".delete-btn");
    if (!delBtn) return;

    const { id, name } = delBtn.dataset;
    if (confirm(`"${name}" tarifini silmek istediğinize emin misiniz?`)) {
      deleteRecipe(id);
      renderTable(searchInput?.value.trim() || "");
    }
  });

  setupResetButton();
  renderTable();
}
