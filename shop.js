/**
 * Возвращает выбранный способ сортировки: "price" или "title"
 */
function getSortMode() {
    const price = document.getElementById("price");
    const title = document.getElementById("title");
    if (price.checked) return "price";
    if (title.checked) return "title";
    return "title"; // значение по умолчанию (совпадает с checked в HTML)
}

/**
 * Очистка контейнера с карточками и перезагрузка данных по выбранной сортировке
 */
function reload() {
    document.getElementById("node_for_insert").innerHTML = "";
    if (getSortMode() === "price") {
        getResponse();   // сортировка по цене
    } else {
        getResponse1();  // сортировка по названию
    }
}

// Переключение price или title
function sort() {
    reload();
}

// Изменение строки поиска
function search() {
    reload();
}

// Загрузка и карточки

/**
 * Загрузка shop.json, сортировка по цене, фильтрация по поиску, вставка карточки в #node_for_insert
 */
async function getResponse() {
    const response = await fetch("shop.json");
    let content = JSON.parse(await response.text());

    content = content.splice(0, 12); // первые 12 товаров
    console.log(content);

    // Сортировка по цене (по возрастанию)
    const content_price = content.sort((a, b) => a.price - b.price);

    // Фильтрация по поиску
    const word = document.getElementById("search").value.toLowerCase();
    const content_filter = content_price.filter((product) => {
        return (
            product.title.toLowerCase().includes(word) ||
            product.description.toLowerCase().includes(word) ||
            product.price.toString().includes(word)
        );
    });
    console.log(content_filter);

    // Карточки
    const node_for_insert = document.getElementById("node_for_insert");
    for (const key in content_filter) {
        node_for_insert.innerHTML += `
            <li style="width: 310px" class="d-flex flex-column m-1 p-1 border bg-body">
                <img style="width: 180px" class="align-self-center" src="${content_filter[key].img}">
                <h5 class="card-title">${content_filter[key].title}</h5>
                <p class="card-text">
                    ${content_filter[key].description}<br>
                    Цена ${content_filter[key].price} р
                </p>
                <input type="hidden" name="vendor_code" value="${content_filter[key].vendor_code}">
                <p class="card-text">
                    Заказать
                    <input class="w-25" type="checkbox" name="check" value="0"
                           onClick="this.value = this.checked ? 1 : 0">
                </p>
            </li>
        `;
    }
}

/**
 * ЗЗагрузка shop.json, сортировка по названию, фильтрация по поиску, вставка карточки в #node_for_insert
 */
async function getResponse1() {
    const response = await fetch("shop.json");
    let content = JSON.parse(await response.text());

    content = content.splice(0, 12); // первые 12 товаров
    console.log(content);

    // Сортировка по названию
    const content_title = content.sort((a, b) => {
        const nameA = a.title.toUpperCase();
        const nameB = b.title.toUpperCase();
        if (nameA < nameB) return -1;
        if (nameA > nameB) return 1;
        return 0;
    });

    // Фильтрация по поиску
    const word = document.getElementById("search").value.toLowerCase();
    const content_filter = content_title.filter((product) => {
        return (
            product.title.toLowerCase().includes(word) ||
            product.description.toLowerCase().includes(word) ||
            product.price.toString().includes(word)
        );
    });
    console.log(content_filter);

    // Карточки
    const node_for_insert = document.getElementById("node_for_insert");
    for (const key in content_filter) {
        node_for_insert.innerHTML += `
            <li style="width: 310px" class="d-flex flex-column m-1 p-1 border bg-body">
                <img style="width: 180px" class="align-self-center" src="${content_filter[key].img}">
                <h5 class="card-title">${content_filter[key].title}</h5>
                <p class="card-text">
                    ${content_filter[key].description}<br>
                    Цена ${content_filter[key].price} р
                </p>
                <input type="hidden" name="vendor_code" value="${content_filter[key].vendor_code}">
                <p class="card-text">
                    Заказать
                    <input class="w-25" type="checkbox" name="check" value="0"
                           onClick="this.value = this.checked ? 1 : 0">
                </p>
            </li>
        `;
    }
}

// Запуск
sort();
