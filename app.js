   let tasks = [];

    const addtask = () => {
      const taskInput = document.getElementById("task-input");
      const text = taskInput.value.trim();

      if (text !== "") {
        // push object instead of string
        tasks.push({ text: text, completed: false });
        taskInput.value = "";
        updateTasksList();
      } else {
        alert("please enter a task");
      }
    };

    const updateTasksList = () => {
      const tasksList = document.getElementById("task-list");
      tasksList.innerHTML = "";

      tasks.forEach((task, index) => {
        const list = document.createElement("li");
        list.innerHTML = `
          <div class="taskItem">
            <div class="task ${task.completed ? "completed" : ""}">
              <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}>
              <p>${task.text}</p>
            </div>
            <div class="icons">
              <button onclick="editTask(${index})">
                <img src="/picture/pen-to-square-regular-full.svg" alt="Edit">
              </button>
              <button onclick="deleteTask(${index})">
                🗑
              </button>
            </div>
          </div>
        `;

        // toggle checkbox
        list.querySelector(".checkbox").addEventListener("change", () => toggleTaskCom(index));

        tasksList.appendChild(list);
      });
    };

    const toggleTaskCom = (index) => {
      tasks[index].completed = !tasks[index].completed;
      updateTasksList();
    };

    const editTask = (index) => {
      const newText = prompt("Edit your task:", tasks[index].text);
      if (newText && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        updateTasksList();
      }
    };

    const deleteTask = (index) => {
      tasks.splice(index, 1);
      updateTasksList();
    };

    document.getElementById("newtask").addEventListener("click", (e) => {
      e.preventDefault();
      addtask();
    });