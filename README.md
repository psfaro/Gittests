# Daylist

A small, responsive task tracker built with plain HTML, CSS, and JavaScript.

## Run

Open [index.html](./index.html) in a modern browser. No installation or build step
is needed. You can also serve this folder with any static web server.

## Features

- Add tasks, mark them complete, and delete them.
- Filter all, to-do, or completed tasks.
- Clear completed tasks and see live task counts.
- Use it on desktop or mobile, including with a keyboard.
- Switch the interface between English, Spanish, and Portuguese using the
  language selector at the top. Your choice is remembered; task text is unchanged.
- Tasks are saved locally in your browser; no accounts or network services.

Browser storage is tied to the browser and page origin, so tasks do not sync
between devices. Private browsing, browser settings, or opening the file directly
may limit persistence. A visible warning appears if storage cannot be read or
written; the list remains usable in memory. Invalid saved data is not overwritten.
Language preferences are saved separately from tasks. If the preference cannot
be read or saved, a warning appears and language switching still works for the
current session.
