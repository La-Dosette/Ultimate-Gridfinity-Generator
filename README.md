# <img src="gridfinity.svg" width="36" height="36" alt=""> Ultimate Gridfinity

Design a modular drawer organizer around the space you actually have. Build the grid and bins in your browser, then download files for a 3D printer or laser cutter.

**[Open the web app ↗](https://la-dosette.github.io/Ultimate-Gridfinity-Generator/)** · **v0.1.0 · First public release**

[Quick start](#quick-start) · [3D printing](#3d-printing) · [Laser cutting](#laser-cutting) · [Assembly guides](#assembly-guides) · [Save and share](#save-and-share)

[![The workshop drawer example in 3D with seven color-coded bins, dividers and resize handles](docs/images/workshop.png)](docs/images/workshop.png)

## Quick start

1. **Try an example.** Open a workshop drawer, a drawer with a cable opening, or a two-tier drawer from the welcome screen. Every example is editable.
2. **Choose a machine.** Start a new project in **3D printing** or **Laser cutting**. Enter the usable bed size and margin, or select a saved machine profile. The **Machine** button lets you change it later.
3. **Fit the drawer.** Use **Grid → Cells** to work in standard Gridfinity units, or **Grid → Exact size** to enter the available width and depth. Set the corner shape and add any cutouts you need.
4. **Lay out the bins.** Draw on the grid, adjust in 3D or enter dimensions in the inspector. Use **Fabrication** to check the arrangement and download your files.

The workshop works on desktop, tablet and phone. On your first visit, it uses the first supported language in your browser preferences. Use **Interface** to switch between English, French, Spanish, German, Italian and Portuguese, or to choose a light, dark or system theme. Desktop shortcuts include **Ctrl+Z** to undo and **Ctrl+Y** to redo.

## 3D printing

### Fit the grid and bins to your drawer

- **Start with a standard 42 mm pitch.** Set an exact outer width and depth when the drawer falls between cell counts. Choose an open, solid or reinforced grid, with screw, magnet or weight options on compatible profiles.
- **Work around obstacles.** Set each outer corner to square, rounded or chamfered. Create holes and edge cutouts, add a border, or import an SVG or DXF outline.
- **Create bins in the scene.** Drag out a rectangle or select connected cells for a custom outline. Use the red **X** and green **Y** handles to resize from either side. Use the blue **Z** handle for height. Adjust colors, compartments and finger access in the inspector.
- **Build upwards.** Use **Add above** to place a bin on the next level. The upper footprint can span multiple lower bins with compatible support. Enable contour following to fit a bin around a grid cutout where the remaining material provides enough support.

| Grid dimensions and shape | Cable opening and adapted bins |
| --- | --- |
| [![Exact size controls in millimetres and grid profile options](docs/images/grid-dimensions.png)](docs/images/grid-dimensions.png) | [![Four bins on a grid with a round cable opening through one bin](docs/images/cutouts.png)](docs/images/cutouts.png) |

[![One upper bin spans three lower bins in the two-tier drawer](docs/images/stacked-bins.png)](docs/images/stacked-bins.png)

### Prepare the print

Open **Fabrication** to review the exported parts. Switch between the assembly, the grid alone and the bins alone. Use **Exploded view** to see how the numbered pieces fit together.

Large grids split into bed-sized pieces. Use **Connectors** to inspect the seams and select a compatible joint. When a bin exceeds the usable bed area, the workshop can split it into numbered pieces with glue faces. Review the split and export status before printing.

| Export | What you get |
| --- | --- |
| **STL** | Individual parts or a ZIP with the grid pieces, bins, connectors and assembly references. |
| **3MF** | A project arranged on the necessary print plates for OrcaSlicer. Select your printer, filament and print profile in the slicer before slicing. |
| **Technical drawing PDF** | Dimensioned top, front and section views. Moving the section slider changes both the plane in 3D and the section drawing. |
| **Assembly guide PDF** | An A4 inventory followed by illustrated assembly steps for the current design. |

| Exploded print assembly | Live section and dimensions |
| --- | --- |
| [![A split grid with printable pieces and stackable bins in exploded view](docs/images/print-layout.png)](docs/images/print-layout.png) | [![A section plane through the cable drawer and its cross-section drawing](docs/images/technical-section.png)](docs/images/technical-section.png) |

## Laser cutting

1. Enter the usable sheet area, stock thickness, kerf and tab clearance in the laser machine profile.
2. Design a grid with through openings and draw panel bins on it. Use a rectangle, a connected freeform outline, or a standalone bin dimensioned in millimetres.
3. Configure the dividers and inspect the **3D assembly**. The **Sheets** view shows the numbered base, walls, dividers and feet as flat panels.
4. Export the grid or bins as **SVG** or **DXF**. Bin ZIPs supply the cutting files, sheet maps and assembly instructions. Indexed bins can also include a two-part jig that positions the feet while the glue sets.

| Assembled panels and dividers | Numbered cutting sheet |
| --- | --- |
| [![An assembled L-shaped laser-cut bin beside a divided rectangular bin](docs/images/laser-assembly.png)](docs/images/laser-assembly.png) | [![A sheet preview with labelled walls, tabs, divider notches and feet](docs/images/laser-sheets.png)](docs/images/laser-sheets.png) |

Use the exported fit coupon to check the tab clearance for your material. A small printed joint serves the same purpose for grid connectors. Fit depends on the machine, material and settings.

## Assembly guides

**Start with the parts inventory.** In **Fabrication → Guide**, the first pages list the pieces, filenames and quantities, plus any required fasteners, magnets, adhesive or tools. Match the G references on grid pieces and B references on bins to the export filenames and diagrams.

**Follow the steps for your design.** The next pages show the order for joining grid pieces, installing the selected hardware, gluing split bin sections and placing bins by level. Download the guide as an A4 PDF in color or black and white.

The preview, the PDF and the assembly instructions in print and laser ZIP files follow the language selected under **Interface → Language**. Part identifiers such as G1 and B1 stay the same in all six languages.

[Download the example assembly guide (PDF)](docs/examples/example-assembly-guide.pdf)

| Parts inventory | Illustrated assembly steps |
| --- | --- |
| [![The parts inventory lists numbered grid pieces, connectors, bins and required screws](docs/images/assembly-guide.png)](docs/images/assembly-guide.png) | [![Assembly pages show how to orient the grid, insert clips, fasten screws and set bins in place](docs/images/assembly-steps.png)](docs/images/assembly-steps.png) |

For a laser project, pair the assembly notes in the export ZIP with the labelled sheet maps. The notes explain how to align and glue the feet, fit the walls and install crossed dividers. [Read the example laser assembly instructions](docs/examples/example-laser-assembly.txt).

## Save and share

The current project autosaves in this browser. Use **My projects** to keep named copies, and **Download project** to save a portable JSON backup. Open that file on another device through **Open a project**. Browser storage can be cleared, so keep a downloaded copy of projects you want to retain.

| Mobile workshop | Saved projects |
| --- | --- |
| <a href="docs/images/mobile-workshop.png"><img src="docs/images/mobile-workshop.png" width="270" alt="The workshop drawer in the mobile 3D editor with the bin controls below"></a> | <a href="docs/images/local-projects-mobile.png"><img src="docs/images/local-projects-mobile.png" width="270" alt="The mobile project library with a saved workshop drawer and a download button"></a> |

---

<sub>AI tools assisted with development.</sub>
