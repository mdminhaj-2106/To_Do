let ul = document.querySelector("ul");
let form = document.querySelector("form");
let inp = form.elements[0];
let tasks = [];

form.addEventListener("submit" , function add (event){
    event.preventDefault();
    let task = document.createElement("li");
    task.innerText = inp.value;
    tasks.push(inp.value);
    task.classList.add("todo");
    ul.appendChild(task);  
    form.reset();
});