# Energy Goals Tracker (design prototype)

A standalone website that shows the 3 GWh energy-saving goal, the status of the
savings projects, and an update page for each project. It is **separate from the
Building-Energy-System software** and shares no code or data with it.

All numbers, names and updates are **fictional** sample data.

## Pages

| File | Page |
|---|---|
| `index.html` | Start page: 3 GWh goal (tank), savings, SEUs, updates |
| `projekte.html` | Project gallery |
| `druckluft.html` | Project: compressed air base load |
| `winterlueftung.html` | Project: winter ventilation |
| `waermerueckgewinnung.html` | Project: compressor heat recovery |
| `standby-p50.html` | Project: test bench P50 standby |
| `lichtsteuerung.html` | Project: lighting control |
| `waschtemperatur.html` | Project: washing temperature Piller 3 |

Images are 3D renders in `assets/img/`.

## How to open it (Windows)

1. Unzip the folder anywhere, for example in `Documents`.
2. Double-click `index.html`. It opens in your browser. That's all.

To edit it in VS Code: *File → Open Folder…* and choose the `energy-goals-tracker`
folder. With the "Live Server" extension installed, right-click `index.html` →
*Open with Live Server* to see changes as you save.

There is nothing to install and no server or database: it is plain HTML.
The font (Inter) loads from Google Fonts when you are online.
