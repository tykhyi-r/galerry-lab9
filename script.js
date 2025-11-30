// Елементи DOM
const galleryEl = document.getElementById("gallery");
const statusEl = document.getElementById("status");
const counterEl = document.getElementById("counter");

const btnMore = document.getElementById("btn-more");
const btnClear = document.getElementById("btn-clear");
const btnDeleteLast = document.getElementById("btn-delete-last");
const btnReverse = document.getElementById("btn-reverse");

// Масив для збереження URL картинок
let images = [];

// При першому завантаженні сторінки — завантажуємо 4 картинки
document.addEventListener("DOMContentLoaded", () => {
    loadMoreImages(4);
});

// Функція створює URL для нової випадкової картинки
// (використовуємо picsum.photos, запит через тег <img>, без fetch)
function generateImageUrl() {
    const uniqueId = Date.now() + Math.random().toString(16).slice(2);
    // кожен раз різний параметр ?random=... → різна картинка
    return `https://picsum.photos/400/250?random=${uniqueId}`;
}

// Додати картинку в масив і DOM
function addImage(url) {
    images.push(url);
    renderGallery();
}

// Перемалювати галерею
function renderGallery() {
    // Очищаємо контейнер
    galleryEl.innerHTML = "";

    if (images.length === 0) {
        statusEl.textContent = "Галерея порожня. Натисніть «Завантажити ще 4».";
    } else {
        statusEl.textContent = "";
    }

    // Створюємо картки для кожного зображення
    images.forEach((url, index) => {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = url;
        img.alt = `Картинка #${index + 1}`;

        const caption = document.createElement("div");
        caption.className = "card-caption";
        caption.textContent = `Картинка #${index + 1}`;

        card.appendChild(img);
        card.appendChild(caption);
        galleryEl.appendChild(card);
    });

    counterEl.textContent = `У галереї: ${images.length} картинок`;
}

// Завантажити ще N картинок (інших за URL)
function loadMoreImages(count = 4) {
    statusEl.textContent = "Завантаження картинок...";

    // Генеруємо потрібну кількість нових URL
    const newImages = [];

    while (newImages.length < count) {
        const url = generateImageUrl();

        // Перевірка, щоб не повторювались ті ж URL в поточному масиві
        if (!images.includes(url) && !newImages.includes(url)) {
            newImages.push(url);
        }
    }

    // Додаємо нові картинки до загального масиву
    images = images.concat(newImages);

    renderGallery();
}

// Обробники кнопок
btnMore.addEventListener("click", () => {
    loadMoreImages(4);
});

btnClear.addEventListener("click", () => {
    images = [];
    renderGallery();
});

btnDeleteLast.addEventListener("click", () => {
    if (images.length === 0) {
        statusEl.textContent = "Немає картинок для видалення.";
        return;
    }
    images.pop();
    renderGallery();
});

btnReverse.addEventListener("click", () => {
    if (images.length === 0) {
        statusEl.textContent = "Немає картинок для перевертання.";
        return;
    }
    images.reverse();
    renderGallery();
});
