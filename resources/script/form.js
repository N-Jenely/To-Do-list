const form = document.getElementById("form");
const tasks = document.getElementById("tasks");

const t1 = document.getElementById("t1");
const t2 = document.getElementById("t2");
const t3 = document.getElementById("t3");
const t4 = document.getElementById("t4");
const t5 = document.getElementById("t5");
const t6 = document.getElementById("t6");
const t7 = document.getElementById("t7");
const t8 = document.getElementById("t8");
const t9 = document.getElementById("t9");

const slots = [t1, t2, t3, t4, t5, t6, t7, t8, t9];

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const taskRename = tasks.value.trim();
  const priority = form.querySelector('input[name="priority"]:checked').value;

  const now = new Date();
  const timeAdded = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const nextSpot = slots.find(function (slot) {
    return slot.textContent.trim() === "Priority Task";
  });

  if (nextSpot) {
    nextSpot.textContent = `${taskRename} (Added at ${timeAdded})`;
    nextSpot.classList.add(`task-priority-${priority}`);
    tasks.value = "";
    tasks.focus();
  }
});

const clearButton = document.getElementById("clear");
clearButton.addEventListener("click", function () {
  slots.forEach(function (slot) {
    slot.textContent = "Priority Task";
    slot.style.textDecoration = "none";
    slot.classList.remove("task-priority-low", "task-priority-medium", "task-priority-high");
  });
});

const completeButton = document.getElementById("complete");
completeButton.addEventListener("click", function () {
  t1.style.textDecoration = "line-through";
}); 

const resetButton = document.getElementById("reset");
resetButton.addEventListener("click", function () {
  t1.style.textDecoration = "none";
});

const completeButton2 = document.getElementById("complete2");
completeButton2.addEventListener("click", function () {
  t2.style.textDecoration = "line-through";
});

const resetButton2 = document.getElementById("reset2");
resetButton2.addEventListener("click", function () {
  t2.style.textDecoration = "none";
}); 

const completeButton3 = document.getElementById("complete3");
completeButton3.addEventListener("click", function () {
  t3.style.textDecoration = "line-through";
});

const resetButton3 = document.getElementById("reset3");
resetButton3.addEventListener("click", function () {
  t3.style.textDecoration = "none";
});

const completeButton4 = document.getElementById("complete4");
completeButton4.addEventListener("click", function () {
  t4.style.textDecoration = "line-through";
});

const resetButton4 = document.getElementById("reset4");
resetButton4.addEventListener("click", function () {
  t4.style.textDecoration = "none";
});

const completeButton5 = document.getElementById("complete5");       
completeButton5.addEventListener("click", function () {
    t5.style.textDecoration = "line-through";
});

const resetButton5 = document.getElementById("reset5");     
resetButton5.addEventListener("click", function () {
    t5.style.textDecoration = "none";
});

const completeButton6 = document.getElementById("complete6");           
completeButton6.addEventListener("click", function () {
    t6.style.textDecoration = "line-through";
});

const resetButton6 = document.getElementById("reset6"); 
resetButton6.addEventListener("click", function () {
    t6.style.textDecoration = "none";
});

const completeButton7 = document.getElementById("complete7");
completeButton7.addEventListener("click", function () {
    t7.style.textDecoration = "line-through";
}); 

const resetButton7 = document.getElementById("reset7");
resetButton7.addEventListener("click", function () {
    t7.style.textDecoration = "none";
}); 

const completeButton8 = document.getElementById("complete8");
completeButton8.addEventListener("click", function () {
    t8.style.textDecoration = "line-through";
}); 

const resetButton8 = document.getElementById("reset8");
resetButton8.addEventListener("click", function () {
    t8.style.textDecoration = "none";
}); 

const completeButton9 = document.getElementById("complete9");
completeButton9.addEventListener("click", function () {
    t9.style.textDecoration = "line-through";
});

const resetButton9 = document.getElementById("reset9");
resetButton9.addEventListener("click", function () {
    t9.style.textDecoration = "none";
});


const changeBtn = document.getElementById("change");
const themes = ["default", "theme1", "theme2", "theme3"];

let currentTheme = localStorage.getItem("theme") || "default";
if (currentTheme !== "default") {
  document.documentElement.setAttribute("data-theme", currentTheme);
}

changeBtn.addEventListener("click", () => {
  const nextIndex = (themes.indexOf(currentTheme) + 1) % themes.length;
  currentTheme = themes[nextIndex];

  if (currentTheme === "default") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", currentTheme);
  }
  localStorage.setItem("theme", currentTheme);
});












