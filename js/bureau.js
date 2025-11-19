




  // Fonction pour afficher/masquer la calculatrice
function toggleCalculator() {
  const calc = document.getElementById("calculator");
  const todo = document.getElementById("todo");

  // Masquer la liste  avant
  todo.style.display = "none";

  // Afficher/Masquer la calculatrice
  calc.style.display = (calc.style.display === "none" || calc.style.display === "") ? "block" : "none";
}

// Fonction pour afficher/masquer la liste de tâches
function toggleTodo() {
  const todo = document.getElementById("todo");
  const calc = document.getElementById("calculator");

  // Masquer la calculatrice avant
  calc.style.display = "none";

  // Afficher/Masquer la liste 
  todo.style.display = (todo.style.display === "none" || todo.style.display === "") ? "block" : "none";
}

// Création de bouton de la calculatrice
document.addEventListener("DOMContentLoaded", () => {
  const calcDisplay = document.getElementById("calcDisplay");
  const buttonsDiv = document.getElementById("buttons");

  const keys = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+", "C"];
  keys.forEach(key => {
    const btn = document.createElement("button");
    btn.textContent = key;

    btn.onclick = () => {
      if (key === "C") {
        calcDisplay.value = "";
      } else if (key === "=") {
        try {
          calcDisplay.value = eval(calcDisplay.value);
        } catch {
          calcDisplay.value = "Erreur";
        }
      } else {
        calcDisplay.value += key;
      }
    };

    buttonsDiv.appendChild(btn);
  });
});

// Ajout d'une tache
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const list = document.getElementById("taskList");
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  // Clic = barrer la tâche
  li.addEventListener("click", () => {
    li.classList.toggle("do");
  });

  // Double clic = supprimer la tâche
  li.addEventListener("dblclick", () => {
    list.removeChild(li);
  });

  list.appendChild(li);
  taskInput.value = "";
}
