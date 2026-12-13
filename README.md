# Energy Goals Tracker (design prototype)

A standalone website that shows the 3 GWh energy-saving goal, the status of the
savings projects, and an update page for each project. It is **separate from the
Building-Energy-System software** and shares no code or data with it.

Project data comes from the action plan (Aktionsplan Energie und Umwelt). The goal
tank on the start page (1,0 / 1,4 / 3,0 GWh) still uses sample numbers.

## Pages

| File | Page |
|---|---|
| `index.html` | Start page: 3 GWh goal (tank), SEUs (PVD, PVO, PPI, Infrastruktur, Sonstiges), latest updates |
| `projekte.html` | The 20 active projects by SEU, plus the archive of all other measures |
| `projekt-*.html` | One page per active project: render, facts, potential, phase, history |

Images are 3D renders in `assets/img/`.

## How to open it (Windows)

1. Unzip the folder anywhere, for example in `Documents`.
2. Double-click `index.html`. It opens in your browser. That's all.

To edit it in VS Code: *File → Open Folder…* and choose the `energy-goals-tracker`
folder. With the "Live Server" extension installed, right-click `index.html` →
*Open with Live Server* to see changes as you save.

There is nothing to install and no server or database: it is plain HTML.
The font (Inter) loads from Google Fonts when you are online.
