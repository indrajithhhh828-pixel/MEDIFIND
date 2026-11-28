let selectedMedicine = null;

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const stockFilter = document.getElementById("stockFilter");
const suggestions = document.getElementById("suggestions");

document.getElementById("medicineCount").textContent = medicines.length;
document.getElementById("pharmacyCount").textContent = pharmacies.length;

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getMatches() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;

    return medicines.filter(m => {
        const textMatch =
            m.brand.toLowerCase().includes(query) ||
            m.salt.toLowerCase().includes(query) ||
            m.category.toLowerCase().includes(query);

        return textMatch && (!category || m.category === category);
    });
}

function renderMedicines() {
    const results = getMatches();
    const container = document.getElementById("medicineResults");

    if (!results.length) {
        container.innerHTML = `
            <div class="empty">
                <strong>No medicines found</strong>
                Try another medicine name, ingredient or category.
            </div>`;
        return;
    }

    container.innerHTML = results.map(m => `
        <article class="card">
            <div class="card-top">
                <div>
                    <div class="medicine-icon">💊</div>
                    <h3>${escapeHTML(m.brand)}</h3>
                    <p class="muted">${escapeHTML(m.salt)}</p>
                </div>
                <span class="tag">${escapeHTML(m.category)}</span>
            </div>

            <div class="details">
                <div class="detail-row">
                    <span>Manufacturer</span>
                    <span>${escapeHTML(m.manufacturer)}</span>
                </div>
                <div class="detail-row">
                    <span>Strength</span>
                    <span>${escapeHTML(m.strength)}</span>
                </div>
                <div class="detail-row">
                    <span>Packaging</span>
                    <span>${escapeHTML(m.packaging)}</span>
                </div>
            </div>

            <div class="price-row">
                <div class="price">
                    ₹${m.mrp.toFixed(2)}
                    <small>Sample MRP per pack</small>
                </div>
            </div>

            <div class="card-buttons">
                <button class="full-btn" onclick="showGenerics(${m.id})">
                    Compare prices
                </button>
                <button class="secondary-btn" onclick="showPharmacies(${m.id})">
                    Find shops
                </button>
            </div>
        </article>
    `).join("");
}

function renderSuggestions() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        suggestions.style.display = "none";
        suggestions.innerHTML = "";
        return;
    }

    const matches = medicines.filter(m =>
        m.brand.toLowerCase().includes(query) ||
        m.salt.toLowerCase().includes(query) ||
        m.category.toLowerCase().includes(query)
    ).slice(0, 5);

    if (!matches.length) {
        suggestions.innerHTML = `
            <div class="suggestion">No matching medicines found</div>`;
        suggestions.style.display = "block";
        return;
    }

    suggestions.innerHTML = matches.map(m => `
        <button class="suggestion" data-id="${m.id}">
            <span>
                <strong>${escapeHTML(m.brand)}</strong>
                <small>${escapeHTML(m.salt)} · ${escapeHTML(m.category)}</small>
            </span>
            <span>₹${m.mrp.toFixed(2)} →</span>
        </button>
    `).join("");

    suggestions.style.display = "block";
}

suggestions.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;

    const medicine = medicines.find(m => m.id === Number(button.dataset.id));
    if (!medicine) return;

    searchInput.value = medicine.brand;
    categoryFilter.value = "";
    suggestions.style.display = "none";
    renderMedicines();
});

searchInput.addEventListener("input", () => {
    renderSuggestions();
    renderMedicines();
});

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        searchMedicines();
    }
    if (event.key === "Escape") {
        suggestions.style.display = "none";
    }
});

document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrap")) {
        suggestions.style.display = "none";
    }
});

function searchMedicines() {
    suggestions.style.display = "none";
    renderMedicines();
    document.getElementById("medicines").scrollIntoView({
        behavior: "smooth"
    });
}

categoryFilter.addEventListener("change", renderMedicines);

function showGenerics(id) {
    const medicine = medicines.find(m => m.id === id);
    if (!medicine) return;

    selectedMedicine = id;

    const container = document.getElementById("genericResults");

    container.innerHTML = medicine.generic.map(g => {
        const savings = ((medicine.mrp - g.price) / medicine.mrp * 100).toFixed(1);
        const difference = (medicine.mrp - g.price).toFixed(2);

        return `
            <article class="card">
                <div class="medicine-icon">🌿</div>
                <span class="tag">Sample comparison</span>
                <h3 style="margin-top:12px">${escapeHTML(g.name)}</h3>
                <p class="muted">Reference: ${escapeHTML(medicine.brand)}</p>
                <p class="muted">Ingredient: ${escapeHTML(medicine.salt)}</p>

                <div class="details">
                    <div class="detail-row">
                        <span>Reference MRP</span>
                        <span>₹${medicine.mrp.toFixed(2)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Alternative price</span>
                        <span>₹${g.price.toFixed(2)}</span>
                    </div>
                </div>

                <div class="saving-box">
                    <strong>${savings}% lower</strong><br>
                    Sample difference: ₹${difference} per pack
                </div>

                <p class="muted">
                    Confirm the ingredient, strength and dosage form with a
                    qualified pharmacist before switching medicines.
                </p>
            </article>`;
    }).join("");

    document.getElementById("generics").scrollIntoView({
        behavior: "smooth"
    });
}

function showPharmacies(id) {
    selectedMedicine = id;
    stockFilter.value = "";
    renderPharmacies();

    document.getElementById("pharmacies").scrollIntoView({
        behavior: "smooth"
    });
}

function renderPharmacies() {
    const container = document.getElementById("pharmacyResults");
    const filter = stockFilter.value;

    const results = pharmacies.filter(p => {
        const status = selectedMedicine === null
            ? null
            : p.stock[selectedMedicine];

        return !filter || (
            selectedMedicine === null
                ? Object.values(p.stock).includes(filter)
                : status === filter
        );
    });

    if (!results.length) {
        container.innerHTML = `
            <div class="empty">
                <strong>No matching pharmacies</strong>
                Try another stock filter or medicine.
            </div>`;
        return;
    }

    container.innerHTML = results.map(p => {
        const status = selectedMedicine === null ? null : p.stock[selectedMedicine];

        const classes = {
            "Available": "in-stock",
            "Low Stock": "low-stock",
            "Out of Stock": "out-stock"
        };

        const statusHTML = status
            ? `<span class="stock ${classes[status]}">${status}</span>`
            : `<span class="tag">Multiple medicines listed</span>`;

        return `
            <article class="card">
                <div class="medicine-icon">🏪</div>
                <h3>${escapeHTML(p.name)}</h3>
                <p class="pharmacy-address">📍 ${escapeHTML(p.address)}</p>

                <div class="details">
                    <div class="detail-row">
                        <span>Phone</span>
                        <span>${escapeHTML(p.phone)}</span>
                    </div>
                    <div class="detail-row">
                        <span>Stock status</span>
                        <span>${statusHTML}</span>
                    </div>
                </div>

                <a class="full-btn call-link" href="tel:${escapeHTML(p.phone)}">
                    ☎ Call pharmacy
                </a>
            </article>`;
    }).join("");
}

stockFilter.addEventListener("change", renderPharmacies);

function clearAll() {
    searchInput.value = "";
    categoryFilter.value = "";
    stockFilter.value = "";
    selectedMedicine = null;
    suggestions.style.display = "none";

    document.getElementById("genericResults").innerHTML = `
        <div class="empty">
            <strong>Your price comparison will appear here</strong>
            Choose a medicine and select “Compare prices”.
        </div>`;

    renderMedicines();
    renderPharmacies();
}

renderMedicines();
renderPharmacies();
