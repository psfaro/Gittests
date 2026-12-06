(() => {
  "use strict";

  const storageKey = "daylist.tasks.v1";
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const clearButton = document.getElementById("clear-completed");
  const warning = document.getElementById("storage-warning");
  const announcement = document.getElementById("announcement");
  let tasks = [];
  let filter = "all";
  let canSave = true;

  function storageError(error, message) {
    console.error(message, error);
    canSave = false;
    warning.textContent = message;
    warning.hidden = false;
  }

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every(task =>
        task !== null && typeof task === "object" &&
        typeof task.id === "string" && task.id.length > 0 &&
        typeof task.title === "string" && task.title.trim().length > 0 &&
        task.title.length <= 200 && typeof task.completed === "boolean"
      ) || new Set(parsed.map(task => task.id)).size !== parsed.length) {
        throw new Error("Invalid saved task data.");
      }
      tasks = parsed;
    }
  } catch (error) {
    storageError(error, "Saved tasks could not be loaded. Changes will stay in memory only. Your existing saved data has not been overwritten.");
  }

  function save() {
    if (!canSave) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (error) {
      storageError(error, "Your tasks could not be saved. You can keep using this list, but new changes will be lost when you close or reload the page.");
    }
  }

  function announce(message) {
    announcement.textContent = message;
  }

  function focusTask(id, control) {
    const row = [...list.children].find(element => element.dataset.id === id);
    if (row) {
      row.querySelector(control).focus();
    } else {
      filterButtons.find(button => button.dataset.filter === filter).focus();
    }
  }

  function createTaskRow(task) {
    const row = document.createElement("li");
    row.className = task.completed ? "task is-completed" : "task";
    row.dataset.id = task.id;

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      save();
      render();
      focusTask(task.id, "input");
      announce(task.completed ? "Task completed." : "Task marked to do.");
    });

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    label.append(checkbox, title);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.setAttribute("aria-label", `Delete task: ${task.title}`);
    remove.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v6M14 10v6"/></svg>';
    remove.addEventListener("click", () => {
      const nextRow = row.nextElementSibling || row.previousElementSibling;
      const nextId = nextRow ? nextRow.dataset.id : null;
      tasks = tasks.filter(candidate => candidate.id !== task.id);
      save();
      render();
      if (nextId) focusTask(nextId, "button");
      else input.focus();
      announce("Task deleted.");
    });

    row.append(label, remove);
    return row;
  }

  function render() {
    const completed = tasks.filter(task => task.completed).length;
    const active = tasks.length - completed;
    const visible = tasks.filter(task =>
      filter === "all" || (filter === "completed" ? task.completed : !task.completed)
    );

    list.replaceChildren(...visible.map(createTaskRow));
    document.getElementById("total-count").textContent = tasks.length;
    document.getElementById("active-count").textContent = active;
    document.getElementById("completed-count").textContent = completed;
    document.getElementById("remaining-count").textContent = `${active} ${active === 1 ? "task" : "tasks"} left`;
    clearButton.disabled = completed === 0;
    document.getElementById("empty-state").hidden = visible.length !== 0;
    const emptyTitle = document.getElementById("empty-title");
    const emptyDescription = document.getElementById("empty-description");
    if (tasks.length === 0) {
      emptyTitle.textContent = "A fresh start.";
      emptyDescription.textContent = "Add your first task and give your day a little direction.";
    } else if (filter === "active") {
      emptyTitle.textContent = "All caught up.";
      emptyDescription.textContent = "Everything is checked off. Take a well-earned breather.";
    } else {
      emptyTitle.textContent = "No completed tasks yet.";
      emptyDescription.textContent = "Check off a task and celebrate a little progress.";
    }
    filterButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });
  }

  input.addEventListener("input", () => input.setCustomValidity(""));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) {
      input.setCustomValidity("Please enter a task, not just spaces.");
      input.reportValidity();
      return;
    }
    tasks.push({ id: crypto.randomUUID(), title, completed: false });
    save();
    filter = "all";
    render();
    form.reset();
    input.focus();
    announce("Task added.");
  });

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filter = button.dataset.filter;
      render();
    });
  });

  clearButton.addEventListener("click", () => {
    const count = tasks.filter(task => task.completed).length;
    tasks = tasks.filter(task => !task.completed);
    save();
    render();
    if (clearButton.disabled) {
      filterButtons.find(button => button.dataset.filter === filter).focus();
    }
    announce(`${count} completed ${count === 1 ? "task" : "tasks"} cleared.`);
  });

  render();
})();
