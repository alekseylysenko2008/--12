// 1. Пошук елементів

// 1.1
const title = document.getElementById("title");
const texts = document.getElementsByClassName("text");
const divs = document.getElementsByTagName("div");

// 1.2
const titleQS = document.querySelector("#title");
const textsQSA = document.querySelectorAll(".text");

// 1.3
const firstDiv = document.querySelector(".container div");
const allDivs = document.querySelectorAll(".container div");
const dataElement = document.querySelector("[data-test]");

console.log(firstDiv);
console.log(allDivs);
console.log(dataElement);

// 2. Навігація по DOM

console.log(firstDiv.parentElement);
console.log(firstDiv.children);
console.log(firstDiv.firstElementChild);
console.log(firstDiv.lastElementChild);

// 2.2
console.log(firstDiv.nextElementSibling);
console.log(firstDiv.nextElementSibling.previousElementSibling);

// 3. Робота зі стилями

// 3.1
title.style.color = "red";
title.style.backgroundColor = "yellow";
title.style.fontSize = "40px";

// 3.2
title.classList.add("active");

setTimeout(() => {
    title.classList.toggle("active");
}, 2000);

// 3.3
document.getElementById("themeBtn")
.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

// 4. Зміна вмісту

// 4.1
document.getElementById("changeBtn")
.addEventListener("click", () => {

    const text = document.getElementById("changeText");

    text.textContent = "Новий текст через textContent";

    text.innerHTML =
        "<b>Новий текст через innerHTML</b>";
});

// 4.2
const htmlBlock = document.createElement("div");

htmlBlock.innerHTML =
    "<h3>HTML доданий через innerHTML</h3>";

document.body.append(htmlBlock);

// 4.3
const fruits = [
    "Яблуко",
    "Банан",
    "Апельсин"
];

const ul = document.createElement("ul");

fruits.forEach(fruit => {
    const li = document.createElement("li");
    li.textContent = fruit;
    ul.append(li);
});

document.getElementById("listContainer")
.append(ul);

// 5. Створення і видалення

// 5.1
document.getElementById("createBtn")
.addEventListener("click", () => {

    const p = document.createElement("p");

    p.textContent =
        "Новий елемент створений через JS";

    document.body.append(p);
});

// 5.2 remove()
document.getElementById("deleteBtn")
.addEventListener("click", () => {

    const element =
        document.getElementById("deleteMe");

    element.remove();
});

// removeChild приклад
const temp = document.createElement("p");
temp.textContent = "Буде видалений removeChild";
document.body.append(temp);

document.body.removeChild(temp);

// 6. Заміна елементів

// 6.1
document.getElementById("replaceBtn")
.addEventListener("click", () => {

    const oldTitle =
        document.getElementById("oldTitle");

    const newTitle =
        document.createElement("h1");

    newTitle.textContent =
        "Новий заголовок";

    oldTitle.replaceWith(newTitle);
});

// 6.2
const oldParagraph =
    document.createElement("p");

oldParagraph.textContent =
    "Старий текст";

document.body.append(oldParagraph);

const h1 = document.createElement("h1");
h1.textContent =
    "Текст замінено на H1";

oldParagraph.replaceWith(h1);

// 7. Атрибути

// 7.1
document.getElementById("attrBtn")
.addEventListener("click", () => {

    const img =
        document.getElementById("img");

    img.setAttribute(
        "src",
        "https://picsum.photos/250"
    );

    console.log(
        img.getAttribute("src")
    );

    img.removeAttribute("alt");
});

// 7.2
const block =
    document.createElement("div");

block.setAttribute(
    "data-id",
    "777"
);

document.body.append(block);

console.log(block.dataset.id);

// 8. Події

document.getElementById("eventBtn")
.addEventListener("click", function () {

    this.textContent =
        "Кнопка натиснута";

    this.style.background =
        "green";

    this.style.color =
        "white";
});

// 9.1 TODO список

const todoInput =
    document.createElement("input");

todoInput.placeholder =
    "Нова задача";

const todoBtn =
    document.createElement("button");

todoBtn.textContent =
    "Додати";

const todoList =
    document.createElement("ul");

document.body.append(
    todoInput,
    todoBtn,
    todoList
);

todoBtn.addEventListener("click", () => {

    const li =
        document.createElement("li");

    li.textContent =
        todoInput.value;

    li.addEventListener("click", () => {
        li.style.textDecoration =
            "line-through";
    });

    const del =
        document.createElement("button");

    del.textContent = "❌";

    del.addEventListener("click", () => {
        li.remove();
    });

    li.append(del);

    todoList.append(li);

    todoInput.value = "";
});

// 9.2 Галерея

document
.querySelectorAll(".gallery img")
.forEach(img => {

    img.addEventListener("click", () => {
        img.classList.toggle("big");
    });

});

// 9.3 Фільтр списку

document
.getElementById("filterInput")
.addEventListener("input", function () {

    const value =
        this.value.toLowerCase();

    document
    .querySelectorAll("#filterList li")
    .forEach(li => {

        li.style.display =
            li.textContent
            .toLowerCase()
            .includes(value)
                ? ""
                : "none";
    });

});