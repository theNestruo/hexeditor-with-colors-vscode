# Hex Editor with Colors

[![Visual Studio Marketplace](https://vsmarketplacebadges.dev/version-short/theNestruo.hexeditor-with-colors.png)](https://marketplace.visualstudio.com/items?itemName=theNestruo.hexeditor-with-colors)
[![Open VSX Version](https://img.shields.io/open-vsx/v/theNestruo/hexeditor-with-colors)](https://open-vsx.org/extension/theNestruo/hexeditor-with-colors)

Fork of Microsoft [Hex Editor](https://marketplace.visualstudio.com/items?itemName=ms-vscode.hexeditor) VS Code extension, with colors.

![Hex Editor with Colors screenshot](screenshot.png)

## Changes

- Remove telemetry
- Added gradient colors scheme
- Added Braille glyphs for decoded text

Already included in Hex Editor (post v1.12.0 - December 1, 2026):

- ~~Reduce decoded text cell width (fixes [#566](https://github.com/microsoft/vscode-hexeditor/issues/566), [PR](https://github.com/microsoft/vscode-hexeditor/pull/601))~~
- ~~Add "Open in Hex Editor" command ([PR](https://github.com/microsoft/vscode-hexeditor/pull/602))~~
- ~~Add rendering styles: colors for both bytes and decoded text, and glyphs for decoded text (fixes [#567](https://github.com/microsoft/vscode-hexeditor/issues/597), [PR](https://github.com/microsoft/vscode-hexeditor/pull/603))~~

## New settings

### Color scheme

- [`hexeditor.byteColors`](vscode://settings/hexeditor.byteColorScheme):
	- `gradient` (new): Bytes are gradient colored.
- [`hexeditor.decodedTextEncoding`](vscode://settings/hexeditor.decodedTextEncoding):
	- `hexeditor.decodedTextEncoding.ascii-braille` (new): Printable ASCII characters and braille glyphs
	- `hexeditor.decodedTextEncoding.braille` (new): Renders braille glyphs based on the byte value

<!--
	TO BE RESTORED AFTER THE REBASE

### Character tables

- [`hexeditor.style.nonPrintableAsciiCharacter`](vscode://settings/hexeditor.style.nonPrintableAsciiCharacter): Rendering style for non-printable ASCII within the decoded text
- [`hexeditor.style.printableAsciiCharacter`](vscode://settings/hexeditor.style.printableAsciiCharacter): Rendering style for printable ASCII within the decoded text
- [`hexeditor.style.nonAsciiCharacter`](vscode://settings/hexeditor.style.nonAsciiCharacter): Rendering style for non-ASCII within the decoded text

Values:

- `dot`: Renders a regular dot
- `middot`: Renders a middle dot (lighter than a regular dot)
- `bullet`: Renders a bullet
- `cross`: Renders a cross (a multiplication sign)
- `symbol`: Renders a glyph that represents the control code
- `ascii`: Renders the actual ASCII character
- `braille`: Renders a braille glyph based on the byte value

Table:

| Category            | `dot`  | `middot`  | `bullet`  | `cross`  | `symbol` | `ascii` | `braille` |
|---------------------|--------|-----------|-----------|----------|----------|---------|-----------|
| `nonPrintableAscii` | `dot`* | `middot`* | `bullet`* | `cross`* | `symbol` |         | `braille` |
| `printableAscii`    |        |           |           |          |          | `ascii` | `braille` |
| `nonAscii`          | `dot`  | `middot`  | `bullet`  | `cross`  |          |         | `braille` |

&ast; Particularly relevant characters (NUL 0x00, TAB 0x09, LF 0x0A, CR 0x0D, whitepace 0x20, and DEL 0x7F) will use their own glyphs
-->

## Credits

- Original [Hex Editor](https://marketplace.visualstudio.com/items?itemName=ms-vscode.hexeditor) VS Code extension Copyright &copy; Microsoft Corporation
- Rainbow palettes inspired by [_"your hex editor should color-code bytes"_](https://simonomi.dev/blog/color-code-your-bytes/) blogpost by [simonomi](https://github.com/simonomi)
- Color gradients, and braille glyph rendering, both inspired by [this contribution](https://github.com/sharkdp/hexyl/pull/247) by [aticu](https://github.com/aticu) to [hexyl](https://github.com/sharkdp/hexyl)
