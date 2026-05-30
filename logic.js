// Get elements by ID

let input = document.getElementById("inp");
let button = document.getElementById("add-btn");
let ul = document.getElementById("ul");

// Add button function
button.addEventListener("click", function () {
if (input.value.trim() === "") {
        alert("Enter a task");
        return;
    }
    
// Create li and span    
    let li = document.createElement("li");
    let span = document.createElement("span");
 
 // Styling span

     span.style.fontSize = "18px"
     span.style.color = "rgb(60, 60, 60)";
     span.style.fontFamily = "Gill Sans, Gill Sans MT, Calibri, Trebuchet MS, sans-serif";
    span.textContent = "🌸 " + input.value;

// Delete button

    let delBtn = document.createElement("button");
    delBtn.style.fontSize = "18px";

// Appending Elements
    li.appendChild(span);
    li.appendChild(delBtn);
    ul.appendChild(li);
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
   
    // Styling delete button
    
    delBtn.textContent = "✕";
    delBtn.style.backgroundColor = "transparent"
    delBtn.style.border = "none"
    delBtn.style.fontSize = "15px"
    delBtn.style.color = "darkred"
    delBtn.style.cursor = "pointer"
    delBtn.style.listStyleImage = "url('icons8-flower-15.png')"

    // Delete li when button clicked
    delBtn.addEventListener("click", function () {
        li.remove();
    });

    input.value = "";
});