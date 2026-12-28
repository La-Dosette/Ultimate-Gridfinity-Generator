# <img src="gridfinity.svg" width="36" height="36" alt=""> Ultimate Gridfinity

**[Open the web app ↗][app]** · **[View on Printables ↗][printables]** · [Try the workshop drawer][workshop] · [See the assembly guide](docs/examples/workshop-assembly.pdf)

Design Gridfinity grids, stackable bins and fitted tool inserts around your drawer. Export files for a 3D printer or laser cutter. The app runs in your browser for free, with no account or installation. After a first visit it also opens offline.

[![The workshop drawer in exploded view with seven colorful bins, bearings, washers and brass nuts above a 6 × 4 grid](docs/images/showcase/workshop-drawer.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/workshop-drawer.png)

**The grid is 252 mm wide. How does it fit on a 220 mm printer?** [Open the two-plate version][compact] to see the same seven bins and a base split into two sections. All nine pieces fit on two 220 × 220 mm plates with a 3 mm margin. You can open both plates in OrcaSlicer from one 3MF file.

[Quick start](#quick-start) · [Custom bins](#custom-bins) · [3D printing](#3d-printing) · [Laser cutting](#laser-cutting) · [Assembly guides](#assembly-guides) · [Save and share](#save-and-share)

## Quick start

1. **Pick a starting point.** [Edit the drawer shown above][workshop] or start a new project in **3D printing** or **Laser cutting**. Use **Machine** to select a saved profile or enter your bed or sheet dimensions.
2. **Measure the drawer.** Use the standard 42 mm pitch or choose **Grid → Exact size** to enter the available width and depth. You can also pick a common IKEA drawer from the list, or measure from a photo with the 80 × 80 mm reference plate. Check a dimension with a tape measure before making the whole grid.
3. **Draw a bin.** Drag across the grid in **Bins**. Use the red X and green Y handles to resize from either side, and the blue Z handle to change the height. Choose **Freeform** to join cells into an L, T or other connected shape.
4. **Check the fit.** Open **Fabrication** to inspect the assembly, review the parts against your machine and download your files.

[![The same workshop drawer in the light desktop editor and dark mobile editor, with X, Y and Z handles on the selected bin](docs/images/showcase/editor.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/editor.png)

Select any gallery image to open its full-resolution PNG. For a closer look at the controls, open the [desktop screenshot](docs/images/showcase/desktop.png) or [phone screenshot](docs/images/showcase/phone.png).

## Custom bins

### Keep the space around a cable

[Move the 24 mm cable opening][cable] and watch the bin wall follow the cutout. The raised wall keeps small parts away from the cable. Check that the bin still has enough support after moving the opening.

[![A circular opening through the orange bin and the grid leaves space for a 24 mm cable passage](docs/images/showcase/cable-cutout.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/cable-cutout.png)

You can round or chamfer individual corners, add an edge cutout, or import an SVG or DXF outline. [See a section through the drawer](docs/images/technical-section.png) to check the clearance.

### Make a place for each tool

[Try the three-wrench insert][tools]. The example has 6 mm pockets and finger cutouts. To fit your own tools, trace them from an overhead photo or import an SVG or DXF outline. Check the dimensions against the actual tools, then adjust the depth and clearance.

**Bits, drills and sockets stand upright.** Choose **Bit, drill or socket holder** to add rows of holes for 1/4 inch hex shanks, a graduated drill series, socket sets, batteries, SD cards or printer nozzles. Sizes can be engraved next to the holes. Enter the real size and the clearance is added.

[![A three-wrench organizer with fitted pockets and finger cutouts for lifting each wrench](docs/images/showcase/tool-insert.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/tool-insert.png)

### Add a removable upper tray

[Open the two-tier drawer][stacked]. The upper tray rests on one square bin and two rectangular bins. Select a lower bin and choose **Add above** to start another level. For a bin smaller than the one below, turn on **Stand on a support plate**: the plate prints separately and holds each bin cell by cell. Check the supports and the available drawer height before printing.

[![A removable 4 × 2 tray above three smaller bins on the same grid](docs/images/showcase/two-tiers.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/two-tiers.png)

Use **Fill the free space** to propose bins for empty cells. Customize the colors, compartments and finger scoops before exporting. A front ramp helps you slide small parts out, and label text can be inlaid flush for a second filament color.

## 3D printing

[Open the 220 mm bed example][compact] and compare it with the [one-piece grid][workshop]. Changing the machine profile changes how the parts fit on the plates. The assembled drawer still measures **252 × 168 mm**.

[![Two 220 × 220 mm print plates holding the two grid sections and seven bins from the workshop drawer](docs/images/showcase/print-plates.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/print-plates.png)

- **Grid.** Choose an open, solid or reinforced base. Compatible profiles offer magnets, screws or weights. Inspect the seams under **Connectors** and test a small joint before printing the full base.
- **Bins.** If a bin exceeds the usable bed area, split it into numbered sections with glue faces. Check the joint locations in the exploded view.
- **Files.** Download individual **STLs**, a **ZIP** of the parts or a **3MF** with the plates arranged for OrcaSlicer. Select your printer, filament and process profiles in the slicer before printing.

## Laser cutting

[Explore the lidded box][laser]. Its eight panels include a base, four finger-jointed walls, a divider and a two-piece lid. The example uses **3 mm stock**.

[![Exploded view of a finger-jointed wooden box showing the base, walls, center divider and lid](docs/images/showcase/laser-bin.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/laser-bin.png)

1. Enter your sheet size, measured stock thickness, kerf and tab clearance. Cut the fit coupon before committing a full sheet.
2. Design a grid and bins, or create a standalone box in millimeters. Check the tabs, dividers and lid in **3D assembly**.
3. Review the numbered panels in **Sheets** and export **SVG** or **DXF**. Use the panel references and assembly notes in the ZIP to match the parts.

[View a cutting sheet](docs/images/laser-sheets.png) · [Read a laser assembly example](docs/examples/example-laser-assembly.txt)

## Assembly guides

[Open the workshop drawer guide (PDF)](docs/examples/workshop-assembly.pdf). The first page lists the grid and seven bins with their filenames. The second shows where each part goes. Match **G** numbers to grid pieces and **B** numbers to bins.

[![Two pages of the workshop drawer guide with a color parts inventory and numbered assembly steps](docs/images/showcase/assembly-guide.png)](https://raw.githubusercontent.com/La-Dosette/Ultimate-Gridfinity-Generator/main/docs/images/showcase/assembly-guide.png)

**Fabrication → Guide** generates an illustrated A4 PDF in color or black and white. Depending on the project, it covers connectors, hardware, gluing and stacking. You can also export dimensioned top, front and section views. Moving the section plane updates the 3D preview and drawing together.

[See a guide with connectors and screws](docs/examples/example-assembly-guide.pdf) · [View the section drawing](docs/images/technical-section.png)

## Save and share

Projects autosave **in the current browser**. Use **My projects** for named copies. Choose **Download project** to keep a JSON backup before clearing browser data or switching devices. Use **Open a project** to restore it.

**Copy share link** creates an editable snapshot. If a messaging app cuts off a long link, send the JSON file instead.

The editor works on desktop, tablet and phone. **Interface** lets you change the theme and select English, French, German, Spanish, Italian or Portuguese. The assembly instructions follow the selected language.

**Built a drawer?** [Post a Make or leave feedback on Printables][printables]. A photo, the drawer dimensions and the machine you used will help other makers adapt your layout.

---

<sub>The gallery combines screenshots, assembly pages and 3D renders of the example designs. Tools and hardware are shown for scale.</sub>

[app]: https://la-dosette.github.io/Ultimate-Gridfinity-Generator/
[printables]: https://www.printables.com/app/kR9E3Rp-ultimate-gridfinity-grid-bin-tool-insert-designer
[compact]: https://la-dosette.github.io/Ultimate-Gridfinity-Generator/#projet=1.rZNNcuIwEIXv0rN1pbARZPAFZjUnSLFQ5BZWRZYoWYRJUdx9niQqdghZ5GdFu8vd33vPzYmeOYzGO2rrisbIe2rp0biRKoqseuet372gtw_GRTStHDlQe6Kj6WJP7XKxqKjjfaqbVAdpLLWioicOmlp0Ym_Uk-NxxNsVaRPRvWvOFe2C6dKqwXcMhGJrE_eyef26F8ueZTASAlpolK6ToSMseOQ8fxlompmUVA8y7AycgaosyyCdAmdxVzdoeOdYRQ8v5LzjtE4dIjQ-bLE4JdA-nCgJRDDKw1My54_5F8_FDRoosK9ns-vz-BLz5elv8ZVsauNMfIE57a31xz_ZeQwHrgi5cjA-FKD8Z1AkwGHIX0H5YS9DHNil7UA6HxUcpuEzUHizzNIvrVdcb2h7rorwbBPCi85bwmFtEt58UviMXNdqLXkip8Tn5BJhSepGZOLrZCk2QuuJjFvJ5NU1GUUhQ9PXP9aMLLQQ-vdEBvHNmZT0P_T82bRvnknee30jwFxuREs7vj8SVS_VJBt_syy7qJzJfg3sW9c9I683otOriXx_dSTlaOaB_dR5an2_EQuQt-f_
[workshop]: https://la-dosette.github.io/Ultimate-Gridfinity-Generator/#projet=1.rZNLbuMwEETv0rMVAkumnbEuMKs5QeAFQzUtIhRpUHQ8geG7T5E0IsVxFvms1CLY_apapRM9cxiNd9TWFY2R99TSo3EjVRRZ9c5bv3vB2T4YF3Fo5ciB2hMdTRd7apeLRUUd71PdpDpIY6kVFT1x0NTiJPZGPTkeR9yuSJuI07vmXNEumC6NGnzHQCi2NnEvk9evczHsWQYjIaCFRuk6GTrCgEfO_ZcG0UxScj3IsDNwBqqyLIN0CpzFHZwq7xyr6GGFnHecpqlDhMSHLeamBbQPJ0r68m1YSt78MT_xXszgAEVTUc9m1-f2JfrL299iK7nUxpn4Am_aW-uPf7LxGA5cEdbKwfhQgPKfQZEAhyF_BOWHvQxxYJemA-l8VDCYms9A4WbppV9ar7je0PZcFeGQlYUXnbeEw9okvPmk8Bm5rtVa8kROC5-TywrLpm6sTHydLMVGaD2REZVMXl2TURQyNH39Y83IQguhf09kEN_EpGz_Q8-f3fbNmOS51xkB5pIRLe34PiSqXqpJNv6yLLuonMl-Xdi30j0jrzei06uJfH8VkhKa-cJ-Kp5a32_EAuTt-T8
[cable]: https://la-dosette.github.io/Ultimate-Gridfinity-Generator/#projet=1.tZK9UsMwEITf5Wg9TOJACG4pqHgCJoUin-ObyFJGVv4mk3dnTwqTFHRA5dNZt_tppTPtOY4SPDXTisbEW2poJX6kihLb3gcX1if0tlF8QtOZkSM1ZzpIm3pqZpNJRS1vta61jkYcNU8VbTh21KCTerEbz-OI3RV1ktB9rC8VraO0KjWElmFh2Tn1vSpD4qqLam-iGAA0YDS-NbElCKw4z38P1DeUXA8mrgUng6t1bKLxFj6TR5zUBu_ZpoCjkA-eVc3uEhA_z6RU2OPNoFhvZuUYWBvx6JOVCDGsj-pSEcLRTyvYnTSaGrirEFutZ5clFhrnna4NCEiTCof8xRr_oYFGKXqWdZ9hZpgvq48SkmbWiZd0AkIXnAuH9xxjijvOWiHqID103XwyfablpSrO0M3Oxeg_nadsF-b15qz535-5kJTn8AfOeJgcpZifyRwFhRrshvyMbRi2JqaBvarD0odk8UR0WK_nDvzFzBeduYHjJjN44bwDxy3-AF7_5rLsdKaRLS9f
[stacked]: https://la-dosette.github.io/Ultimate-Gridfinity-Generator/#projet=1.tZFBbsIwEEXvMt1aKCSIVr5AVz0BYuE448TC2MgxIIS4e7_tIrpgCauMx57__p9c6cRxtsGTXAqaEx9IUm_9TIIS68kHF8YLeodofULTqZkjySud7ZAmkl3TCBr4kOs211FZR3IlaMfRkEQnTVbvPM8zXgsyNqG7aG-CxmiHLLUPAwOh2bnM_VOGxF1X0ElFq2BAwqPyg4oDQaDnMn8faB9WSr1XcbRIBqp2rKLyGpxmgaQ6eM86BUQhHzxnNX1MsLjZQjcvQG6ulP2V14iUs4Vz-eKMe9hCoxYT23Eq4x3m6-mnxsopjfU2XZDNBOfC-bsET_HIRSvEPEgfxqy7JdP2JioZuoVcQc_I8PYS8rLTn2r1IOeN_SfXHbyDbEyv2q8HGX_9-bZx8YJtOz4x1Gueu4d1s2pMDw_b2y8
[laser]: https://la-dosette.github.io/Ultimate-Gridfinity-Generator/#projet=1.TVFBbgIxDPyLe40Q3UIl8ofeKyEOITG7LlkHJQFUof17J7sg9eSJY49n7AfdOBdJSvbdUKl8IUtH0UKGKvtBU0z9L3LRFc5ILtE-6C6hDmS367WhwJeGPzrg7CSS3Rg6cz6RRaYO4s_KpaDC0EkqsqvO0JiuCkxlcJnDpqPJUJ8lNPYxBcaX5xiblOcwsL5GGbq5LG4hqE6Dy6ERHHnufzU0Rc-WGY8u9wKz6PeRXXbqMWe9gnmfVNnXBHekSbmx-WuF6v0BvG0ndv-gpm-uhstmN93niPfiDwkA2BtY-mFu33QgWJ5fi69x_L_KnyTaCrEb7XEO_AW5SQD8nofFZSlnUUQKOV1oaupwHFTbPb353a7bftJhOkx_
[tools]: https://la-dosette.github.io/Ultimate-Gridfinity-Generator/#projet=1.jVdbbttIELxKwP2lBnw_dIc9geEPRqYlIjJlUNpkA8N336rq6WGwQID82Gxypqe6uqopfmTf5-2-3NbsWObZ_TG_Z8fs67Leszx7zKfLervezj9x731b1gduXqf7vGXHj-zH8vK4ZMe6KPLsZX7ndcXrbVqu2bHJs2_z9podcedxWU7f1vl-x-o8e10euBuqzzw7b8sLU73dXmYccZqvV54bMyNFzItd36dtmQDgCIzT-jJtLxkSfJ213zdUOxRdv03beUFl2H-6ztM2rSecUwRUerqt63x63FBKtt7WmdlO_zwA8ekZeUnA8ekjIz6tRkms7fZD_xHjOQDihlV1mZfzRdtr7LfobyuLVb4u6_L4idqQeN607gNMXJG2_D-6lhytZ7Jc4vp-md5n27BOb0xYVl_e3r782Ob1dEHK9xs6wwVPh74IXd4950-HdkxXLa7qMKTrgwdcctAa7Gt5HYqeYTeGts0PfegqhUOoy_ww6roLw5gfSpBocatnZRnKVnEdOosHS4WLCnEVahCjQ8dBcavc7RBAAOOmUdxZvioUyt82oe2VrzHQVRgbnd-VivEAUAHYQuBCuiFUCpsxFAi70OvwBodhcRvsIaDmhyZUBN60AWljwKRYFq8AFzsUESXTtUzXWql96IkcQEekG0KvlV1oEAEWq0SRBSKALrRxBB6FFWsCRQ1LRsitYLBAxeBJURM61VdraRdKsDmgW4x6wentEHSJTHWhIvFoIYE3YeBK9JeF1-DWIna7DB1zIurzIt3e72JH3GDJYi47x48RBEcgdA5OwB23avKSVK-Xa2Q4F8ZUIkosOoki2PkV90692uJdUce8YWxkam_srjU-BdKES0J6cbmYmFxLprQkNOlwl6FkuqtUKt5FLJHvGpcHkgXMIskh5qDdQDLY7i_5b7efrGmXMq08-_yZ78Oi-N2w6Cqiao14FoTyPAIrY832C7BFlI_h11KYwtYiT4GRAJx6inIgUXAoYjoglUlGt_sgl4wqroV8pPXBWGxtOBTIH1k1rw8WVqHn4zIUloyk6Ll0xe5xbLEpDrvg7AEEhVAIcEKS9pT4CaUWlKaJQCvlhkZsVBjuBt0BUOAR1zV3kRDpr6awU8S8IAtLLdC1pAkAllMSbvpQ4nz0k-iAtQYxUDQDTGaDJk-gXuAGc9I3ZKPJUkjgTShAESJZpMXLgyOIBoQGOakhXy2EBBHBqXEC1VjZ2YBHj2rOu-hisGqjMA4nziqoXYPAWh1ljqiqNDrsvt_WFt-hbJ5MB8VzDEOEYPAcnZA7cNbkJalaL1ZEOA_iKFJk9EX2jNjIqyh3xtUNbwb75G1SA61_1trY2dh2j0wTLgkTTNKL1JTEJKklpUmHSYYSadKoJJwUbApPAjcD7PqnPXZ3yDy7d2St5Cz5zm1npnRPyrDy669zY_zd2ODo5fjUlGdpIs4CCKJD5wdjRBGkE0O3gv0qQRaFcX5iFdaiGzYwS2CTN4wG1KgXXSQe_UU4oMDIIOUbZUF6OUTArz2FfhTasGVjFBpLwKjIpmkDBcPWUJutxUtJPyYKQYYWbEBoTEMLiPAaNGXgtvCXKqe2UYMfWpqQNbQBhLVtrcHBHgB2-knGE1B2bdZBNGAhX3tUJV7TMqlSAmmvl30n9dJsgqaZgxIBO_56I-0yvou-wz4wyYLhB8512E4n4HRFpUzI97N-63AfGsII_YnW46xsgMEicIh-MiX6yt9v8d0Wu4zNGmRwTq15Yff329jiO5jMc-kYP0UIHIDARWyGO8K2krwiVevFigjnQRw5RaLP2ROzTqxIj5xbP2I7rFV7p9DE2EN2NzY3Nj5FUkUShSSTFEM5JTVRaS40U6GL0CSaFEq2knol7aRs6T7JXqZInpBjkmFkJ3eTec2tZkZMPpRLZdLnT3zmPG76DsKXiT5S9Gn0r_7ii_GAI_xrrMuzaT1fbYV93GBfho8sTpy4Gd9ZafP-IfdHW6tftv7ZscKPz7gb7zxlfxWv4-s4Z7j9-R8
