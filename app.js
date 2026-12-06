(() => {
  "use strict";

  const storageKey = "daylist.tasks.v1";
  const languageStorageKey = "daylist.language.v1";
  const translations = {
    en: {
      pageTitle: "Daylist - Your daily task tracker",
      home: "Daylist home",
      languageLabel: "Language",
      tagline: "Less noise. More focus.",
      eyebrow: "A LITTLE EVERY DAY",
      heading: "Make room for what matters.",
      intro: "Your tasks, one clear list. Take it one thing at a time.",
      summary: "Task summary",
      totalTasks: "Total tasks",
      activeTasks: "Still to do",
      completedTasks: "Completed",
      listTitle: "Your task list",
      localBadge: "Just for you",
      newTask: "New task",
      placeholder: "What would you like to get done?",
      addTask: "Add task",
      filterTasks: "Filter tasks",
      all: "All",
      toDo: "To do",
      completed: "Completed",
      clearCompleted: "Clear completed",
      tasks: "Tasks",
      encouragement: "Progress, not perfection.",
      footer: "No accounts. No distractions. Saved in this browser.",
      emptyTitle: "A fresh start.",
      emptyDescription: "Add your first task and give your day a little direction.",
      caughtUpTitle: "All caught up.",
      caughtUpDescription: "Everything is checked off. Take a well-earned breather.",
      noCompletedTitle: "No completed tasks yet.",
      noCompletedDescription: "Check off a task and celebrate a little progress.",
      requiredError: "Please enter a task.",
      whitespaceError: "Please enter a task, not just spaces.",
      taskAdded: "Task added.",
      taskCompleted: "Task completed.",
      taskActive: "Task marked to do.",
      taskDeleted: "Task deleted.",
      languageChanged: "Language changed.",
      remaining: count => `${count} ${count === 1 ? "task" : "tasks"} left`,
      cleared: count => `${count} completed ${count === 1 ? "task" : "tasks"} cleared.`,
      deleteTask: title => `Delete task: ${title}`,
      taskLoadError: "Saved tasks could not be loaded. Changes will stay in memory only. Your existing saved data has not been overwritten.",
      taskSaveError: "Your tasks could not be saved. You can keep using this list, but new changes will be lost when you close or reload the page.",
      languageLoadError: "Your saved language could not be loaded. Language changes will apply only until you close or reload the page.",
      languageSaveError: "Your language choice could not be saved. It will apply only until you close or reload the page."
    },
    es: {
      pageTitle: "Daylist - Tu lista de tareas diaria",
      home: "Inicio de Daylist",
      languageLabel: "Idioma",
      tagline: "Menos ruido. M\u00e1s enfoque.",
      eyebrow: "UN POCO CADA D\u00cdA",
      heading: "Haz espacio para lo que importa.",
      intro: "Tus tareas, en una lista clara. Una cosa a la vez.",
      summary: "Resumen de tareas",
      totalTasks: "Total de tareas",
      activeTasks: "Pendientes",
      completedTasks: "Completadas",
      listTitle: "Tu lista de tareas",
      localBadge: "Solo para ti",
      newTask: "Nueva tarea",
      placeholder: "\u00bfQu\u00e9 te gustar\u00eda hacer?",
      addTask: "A\u00f1adir tarea",
      filterTasks: "Filtrar tareas",
      all: "Todas",
      toDo: "Pendientes",
      completed: "Completadas",
      clearCompleted: "Borrar completadas",
      tasks: "Tareas",
      encouragement: "Progreso, no perfecci\u00f3n.",
      footer: "Sin cuentas. Sin distracciones. Guardado en este navegador.",
      emptyTitle: "Un nuevo comienzo.",
      emptyDescription: "A\u00f1ade tu primera tarea y dale un poco de rumbo a tu d\u00eda.",
      caughtUpTitle: "Todo al d\u00eda.",
      caughtUpDescription: "Todo est\u00e1 completado. T\u00f3mate un merecido descanso.",
      noCompletedTitle: "A\u00fan no hay tareas completadas.",
      noCompletedDescription: "Completa una tarea y celebra un peque\u00f1o avance.",
      requiredError: "Introduce una tarea.",
      whitespaceError: "Introduce una tarea, no solo espacios.",
      taskAdded: "Tarea a\u00f1adida.",
      taskCompleted: "Tarea completada.",
      taskActive: "Tarea marcada como pendiente.",
      taskDeleted: "Tarea eliminada.",
      languageChanged: "Idioma cambiado.",
      remaining: count => `${count} ${count === 1 ? "tarea pendiente" : "tareas pendientes"}`,
      cleared: count => `${count} ${count === 1 ? "tarea completada borrada" : "tareas completadas borradas"}.`,
      deleteTask: title => `Eliminar tarea: ${title}`,
      taskLoadError: "No se pudieron cargar las tareas guardadas. Los cambios solo se conservar\u00e1n en memoria. No se han sobrescrito tus datos guardados.",
      taskSaveError: "No se pudieron guardar tus tareas. Puedes seguir usando la lista, pero los cambios nuevos se perder\u00e1n al cerrar o recargar la p\u00e1gina.",
      languageLoadError: "No se pudo cargar tu idioma guardado. Los cambios de idioma solo se aplicar\u00e1n hasta que cierres o recargues la p\u00e1gina.",
      languageSaveError: "No se pudo guardar el idioma elegido. Solo se aplicar\u00e1 hasta que cierres o recargues la p\u00e1gina."
    },
    pt: {
      pageTitle: "Daylist - A tua lista de tarefas di\u00e1ria",
      home: "In\u00edcio do Daylist",
      languageLabel: "Idioma",
      tagline: "Menos ru\u00eddo. Mais foco.",
      eyebrow: "UM POUCO TODOS OS DIAS",
      heading: "D\u00e1 espa\u00e7o ao que importa.",
      intro: "As tuas tarefas, numa lista clara. Uma coisa de cada vez.",
      summary: "Resumo de tarefas",
      totalTasks: "Total de tarefas",
      activeTasks: "Por fazer",
      completedTasks: "Conclu\u00eddas",
      listTitle: "A tua lista de tarefas",
      localBadge: "S\u00f3 para ti",
      newTask: "Nova tarefa",
      placeholder: "O que gostarias de fazer?",
      addTask: "Adicionar tarefa",
      filterTasks: "Filtrar tarefas",
      all: "Todas",
      toDo: "Por fazer",
      completed: "Conclu\u00eddas",
      clearCompleted: "Limpar conclu\u00eddas",
      tasks: "Tarefas",
      encouragement: "Progresso, n\u00e3o perfei\u00e7\u00e3o.",
      footer: "Sem contas. Sem distra\u00e7\u00f5es. Guardado neste navegador.",
      emptyTitle: "Um novo come\u00e7o.",
      emptyDescription: "Adiciona a tua primeira tarefa e d\u00e1 um pouco de rumo ao teu dia.",
      caughtUpTitle: "Tudo em dia.",
      caughtUpDescription: "Est\u00e1 tudo conclu\u00eddo. Faz uma pausa merecida.",
      noCompletedTitle: "Ainda n\u00e3o h\u00e1 tarefas conclu\u00eddas.",
      noCompletedDescription: "Conclui uma tarefa e celebra um pequeno progresso.",
      requiredError: "Introduz uma tarefa.",
      whitespaceError: "Introduz uma tarefa, n\u00e3o apenas espa\u00e7os.",
      taskAdded: "Tarefa adicionada.",
      taskCompleted: "Tarefa conclu\u00edda.",
      taskActive: "Tarefa marcada como por fazer.",
      taskDeleted: "Tarefa eliminada.",
      languageChanged: "Idioma alterado.",
      remaining: count => `${count} ${count === 1 ? "tarefa" : "tarefas"} por fazer`,
      cleared: count => `${count} ${count === 1 ? "tarefa conclu\u00edda removida" : "tarefas conclu\u00eddas removidas"}.`,
      deleteTask: title => `Eliminar tarefa: ${title}`,
      taskLoadError: "N\u00e3o foi poss\u00edvel carregar as tarefas guardadas. Os novos dados ficar\u00e3o apenas na mem\u00f3ria. Os dados guardados n\u00e3o foram substitu\u00eddos.",
      taskSaveError: "N\u00e3o foi poss\u00edvel guardar as tarefas. Podes continuar a usar a lista, mas as novas altera\u00e7\u00f5es ser\u00e3o perdidas ao fechar ou recarregar a p\u00e1gina.",
      languageLoadError: "N\u00e3o foi poss\u00edvel carregar o idioma guardado. As altera\u00e7\u00f5es de idioma ser\u00e3o aplicadas apenas at\u00e9 fechares ou recarregares a p\u00e1gina.",
      languageSaveError: "N\u00e3o foi poss\u00edvel guardar o idioma escolhido. Ser\u00e1 aplicado apenas at\u00e9 fechares ou recarregares a p\u00e1gina."
    }
  };
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const list = document.getElementById("task-list");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const clearButton = document.getElementById("clear-completed");
  const warning = document.getElementById("storage-warning");
  const announcement = document.getElementById("announcement");
  const languageSelect = document.getElementById("language-select");
  const languageWarning = document.getElementById("language-warning");
  let tasks = [];
  let filter = "all";
  let canSave = true;
  let language = "en";
  let canSaveLanguage = true;

  function t(key, ...values) {
    const translation = translations[language][key];
    return typeof translation === "function" ? translation(...values) : translation;
  }

  function storageError(error, key, element) {
    console.error(t(key), error);
    element.dataset.i18n = key;
    element.textContent = t(key);
    element.hidden = false;
  }

  function updateInputValidity() {
    input.setCustomValidity(input.value.trim() ? "" : t(input.value ? "whitespaceError" : "requiredError"));
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    document.title = t("pageTitle");
    languageSelect.value = language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = t(element.dataset.i18n);
    });
    for (const attribute of ["placeholder", "aria-label"]) {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(element => {
        element.setAttribute(attribute, t(element.getAttribute(`data-i18n-${attribute}`)));
      });
    }
    updateInputValidity();
  }

  try {
    const savedLanguage = localStorage.getItem(languageStorageKey);
    if (savedLanguage !== null) {
      if (!Object.hasOwn(translations, savedLanguage)) {
        throw new Error("Unsupported saved language.");
      }
      language = savedLanguage;
    }
  } catch (error) {
    canSaveLanguage = false;
    storageError(error, "languageLoadError", languageWarning);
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
    canSave = false;
    storageError(error, "taskLoadError", warning);
  }

  function save() {
    if (!canSave) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (error) {
      canSave = false;
      storageError(error, "taskSaveError", warning);
    }
  }

  function announce(key, ...values) {
    announcement.textContent = t(key, ...values);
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
      announce(task.completed ? "taskCompleted" : "taskActive");
    });

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;
    label.append(checkbox, title);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-button";
    remove.setAttribute("aria-label", t("deleteTask", task.title));
    remove.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v6M14 10v6"/></svg>';
    remove.addEventListener("click", () => {
      const nextRow = row.nextElementSibling || row.previousElementSibling;
      const nextId = nextRow ? nextRow.dataset.id : null;
      tasks = tasks.filter(candidate => candidate.id !== task.id);
      save();
      render();
      if (nextId) focusTask(nextId, "button");
      else input.focus();
      announce("taskDeleted");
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
    document.getElementById("remaining-count").textContent = t("remaining", active);
    clearButton.disabled = completed === 0;
    document.getElementById("empty-state").hidden = visible.length !== 0;
    const emptyTitle = document.getElementById("empty-title");
    const emptyDescription = document.getElementById("empty-description");
    if (tasks.length === 0) {
      emptyTitle.textContent = t("emptyTitle");
      emptyDescription.textContent = t("emptyDescription");
    } else if (filter === "active") {
      emptyTitle.textContent = t("caughtUpTitle");
      emptyDescription.textContent = t("caughtUpDescription");
    } else {
      emptyTitle.textContent = t("noCompletedTitle");
      emptyDescription.textContent = t("noCompletedDescription");
    }
    filterButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });
  }

  languageSelect.addEventListener("change", () => {
    language = languageSelect.value;
    applyLanguage();
    render();
    if (canSaveLanguage) {
      try {
        localStorage.setItem(languageStorageKey, language);
      } catch (error) {
        canSaveLanguage = false;
        storageError(error, "languageSaveError", languageWarning);
      }
    }
    announce("languageChanged");
  });

  input.addEventListener("input", updateInputValidity);
  input.addEventListener("invalid", updateInputValidity);
  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) {
      updateInputValidity();
      input.reportValidity();
      return;
    }
    tasks.push({ id: crypto.randomUUID(), title, completed: false });
    save();
    filter = "all";
    render();
    form.reset();
    updateInputValidity();
    input.focus();
    announce("taskAdded");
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
    announce("cleared", count);
  });

  applyLanguage();
  languageSelect.disabled = false;
  render();
})();
