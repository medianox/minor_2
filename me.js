// ===== Загрузка и запуск =====

/**
 * Загрузка json и заполнение страницы
 */
async function loadPage() {
    const response = await fetch("me.json");
    const data = await response.json();

    renderProgram(data.program);
    renderPeople(data.people);
}

// О программе

function renderProgram(program) {
    // Название программы
    document.getElementById("program_title").textContent = program.title;

    // Описание
    const textNode = document.getElementById("program_text");
    textNode.innerHTML = "";
    program.description.split("\n\n").forEach(paragraph => {
        const p = document.createElement("p");
        p.className = "card-text";
        p.textContent = paragraph;
        textNode.appendChild(p);
    });

    // Ссылка на программу
    const link = document.getElementById("program_link");
    link.href = program.link;
    link.textContent = "Ссылка на программу";
}

// Участники

function renderPeople(people) {
    const container = document.getElementById("people");
    container.innerHTML = "";

    people.forEach(person => {
        container.innerHTML += `
            <div class="card m-2" style="width: 18rem;">
                <img src="${person.img}" class="card-img-top" alt="${person.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${person.name}</h5>
                    <h6 class="card-subtitle mb-2 text-muted">${person.role}</h6>
                    <p class="card-text">
                        <a href="mailto:${person.email}">${person.email}</a>
                    </p>
                    ${person.link ? `<p class="card-text"><a href="${person.link}" target="_blank">Страница на сайте ВШЭ</a></p>` : ""}
                    ${person.kr1 ? `<p class="card-text"><a href="${person.kr1}" target="_blank">КР №1</a></p>` : ""}
                    ${person.kr2 ? `<p class="card-text"><a href="${person.kr2}" target="_blank">КР №2</a></p>` : ""}
                </div>
            </div>
        `;
    });
}

// Запуск
loadPage();