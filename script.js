let newDiv = document.createElement("div");
newDiv.classList.add("container");
newDiv.id = "wraper";

let img = document.createElement("img");
img.src = "facebool-icon.png";
img.alt = "facebook";

newDiv.appendChild(img);

document.getElementById("wraper-element").appendChild(newDiv);

let btn = document.createElement("button");
btn.textContent = "Click here";
btn.addEventListener("click", onClick);
function onClick() {
  alert("Hello");
}

document.getElementById("wraper-element").appendChild(btn);
