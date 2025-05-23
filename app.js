let ul = document.querySelector("ul");
let form = document.querySelector("form");
let inp = form.elements[0];
let tasks = [];

form.addEventListener("submit" , function add (event){
    event.preventDefault();
    let task = document.createElement("li");
    let rem = document.createElement("button");
    rem.innerText = "Remove";
    rem.classList.add("btn-rem");
    let para = document.createElement("p");
    para.innerText = inp.value;
    
    task.appendChild(para);
    tasks.push(inp.value);
    task.classList.add("todo");
    task.append(rem);
    task.style.display = "flex";
    task.style.justifyContent = "space-between"
    task.style.alignItems = "center";
    ul.appendChild(task);  
    rem.addEventListener("click" , function remove(){
        ul.removeChild(this.parentElement);
    });
    form.reset();
});

// let dels = document.querySelectorAll(".btn-rem");
// for (del of dels){
//     del.addEventListener("click", function remove(){
//         ul.removeChild(this.parentElement);
//     });
// }