const pageInput = document.getElementById('pageInput');
const limitInput = document.getElementById('limitInput');
const requestBtn = document.getElementById('requestBtn');
const errorDiv = document.getElementById('error');
const imagesDiv = document.getElementById('images');

function isValidNumber(value, min, max) {
    const num = Number(value);
    return !isNaN(num) && num >= min && num <= max && Number.isInteger(num);
}

function showError(message) {
    errorDiv.innerHTML = `<div class="error">${message}</div>`;
}

function clearError() {
    errorDiv.innerHTML = '';
}

function displayImages(images) {
    if (!images || images.length === 0) {
        imagesDiv.innerHTML = '<div>Нет изображений</div>';
        return;
    }
    let html = '<div class="image-container">';
    for (let i = 0; i < images.length; i++) {
        const image = images[i];
        html += `
            <div>
                <img src="${image.download_url}" alt="${image.author}">
                <p>Автор: ${image.author}</p>
            </div>
        `;
    }
    html += '</div>';
    imagesDiv.innerHTML = html;
}

function saveToLocalStorage(page, limit, images) {
    const data = {
        page: page,
        limit: limit,
        images: images,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('lastRequest', JSON.stringify(data));
}

function loadFromLocalStorage() {
    const savedData = localStorage.getItem('lastRequest');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            displayImages(data.images);
            pageInput.value = data.page;
            limitInput.value = data.limit;
        } catch (error) {
            console.error('Ошибка загрузки из localStorage:', error);
        }
    }
}

async function fetchImages() {
    clearError();
    const page = pageInput.value;
    const limit = limitInput.value;
    const isPageValid = isValidNumber(page, 1, 10);
    const isLimitValid = isValidNumber(limit, 1, 10);
    
    if (!isPageValid && !isLimitValid) {
        showError('Номер страницы и лимит вне диапазона от 1 до 10');
        return;
    }
    
    if (!isPageValid) {
        showError('Номер страницы вне диапазона от 1 до 10');
        return;
    }
    
    if (!isLimitValid) {
        showError('Лимит вне диапазона от 1 до 10');
        return;
    }
    
    try {
        const url = `https://picsum.photos/v2/list?page=${page}&limit=${limit}`;
        console.log('Запрос:', url);
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Ошибка загрузки изображений');
        }
        const images = await response.json();
        displayImages(images);
        saveToLocalStorage(page, limit, images);
    } catch (error) {
        showError('Ошибка при загрузке данных. Попробуйте позже.');
        console.error('Ошибка:', error);
    }
}

requestBtn.addEventListener('click', fetchImages);
loadFromLocalStorage();