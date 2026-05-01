function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");

  let span = document.createElement("span");
  span.textContent = "🌺 " + taskText;

  li.appendChild(span);

  span.onclick = function () {
    li.classList.toggle("done");
  };

  let btn = document.createElement("button");
  btn.textContent = "🗑️";
  btn.classList.add("delete");
  btn.onclick = function (e) {
    e.stopPropagation();
    li.style.transform = "scale(0)";
    li.style.opacity = "0";
    li.style.transition = "0.3s";
    setTimeout(() => li.remove(), 300);
  };

  li.appendChild(btn);
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}