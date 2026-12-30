# FFX Card Editor

Edits Final Fantasy X saves directly inside a PS2 memory card file (`.ps2`), in a phone browser.

**Open it: https://jfsat.github.io/ffx-save-editor/**

In Chrome, use the menu's "Add to Home screen" to keep it as an app. After the first visit it works offline.
The editor has no dependencies and uploads nothing: your card stays on your device.

## Use
1. Export the memory card from ARMSX2 and copy it somewhere safe.
2. Open the editor, choose the `.ps2` file, and pick a save.
3. Edit, tap **Review and save**, and download the edited card.
4. Import it in ARMSX2, close the game fully, and load from the game's Load Game menu. A save state brings the old card back.

## What it edits
Gil, Al Bhed primers, celestial crests and sigils, items, and each party member's HP, MP, overdrive, base stats and sphere levels.
It also teaches Aeons abilities without using items: the 62 that the game's own Aeon menu offers in the North American version, for each Aeon already obtained except Yojimbo and the Magus Sisters.
The Gear tab changes the ability slots and abilities of weapons and armor, and makes new ones. Ribbon and the Distill abilities aren't offered, because the North American version doesn't have them.

## How it stays safe
* The file you open is never changed. The edited card is a new file.
* Only the edited save's own pages are rewritten, with new page check bytes (ECC) and a new save checksum.
* The new card is read back and compared before it is offered for download.
* Saves with a wrong checksum can't be opened.

## Tested with
The North American release (SLUS-20312) on 8 MB cards. Other regions and card sizes should open but haven't been tried.

## Credits
Written from scratch. The save's layout was learned from the documentation of
[ffx-save-editor-all-platform](https://github.com/the1corrupted/ffx-save-editor-all-platform), which began as a port of FFXED.
The rules for naming gear come from [FFX-RNG-tracker](https://github.com/Grayfox96/FFX-RNG-tracker) (MIT).
Unofficial, and not affiliated with Square Enix.
