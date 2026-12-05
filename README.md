# Hex Editor with Colors

[![Visual Studio Marketplace](https://vsmarketplacebadges.dev/version-short/theNestruo.hexeditor-with-colors.png)](https://marketplace.visualstudio.com/items?itemName=theNestruo.hexeditor-with-colors)
[![Open VSX Version](https://img.shields.io/open-vsx/v/theNestruo/hexeditor-with-colors)](https://open-vsx.org/extension/theNestruo/hexeditor-with-colors)

Fork of Microsoft [Hex Editor](https://marketplace.visualstudio.com/items?itemName=ms-vscode.hexeditor) VS Code extension, with colors.

![Hex Editor with Colors screenshot](screenshot.png)

## Changes

- Remove telemetry
- Added gradient color scheme: Bytes are gradient colored
- Added braille decoded text encoding: Printable ASCII characters and braille glyphs based on the byte value
- Added separate options to be able to use different color schemes in hex and decoded text

Previous changes that now are part of the base Microsoft [Hex Editor](https://marketplace.visualstudio.com/items?itemName=ms-vscode.hexeditor) (post v1.12.0 - December 1, 2026):

- ~~Reduce decoded text cell width~~
- ~~Add "Open in Hex Editor" command~~
- ~~Add rendering styles: colors for both bytes and decoded text, and glyphs for decoded text~~ (partial implementation)

## New settings

### Color scheme

- [`hexeditor.byteColors`](vscode://settings/hexeditor.byteColors):

	- `gradient` (new option): Bytes are gradient colored.

- [`hexeditor.decodedTextEncoding`](vscode://settings/hexeditor.decodedTextEncoding):

	- `ascii-braille` (new option): Printable ASCII characters and braille glyphs.

	- `braille` (new option): Renders braille glyphs based on the byte value.

- [`hexeditor.decodedTextColors`](vscode://settings/hexeditor.decodedTextColors) (new setting): Colors bytes by their value in the decoded text, so that patterns in the data stand out.

	- `none`: Decoded text is not colored.

	- `dimNonPrintable`: Non-printable ASCII (such as whitespace and control characters), and non-ASCII bytes are dimmed, so that the text stands out.

	- `categories`: Decoded text is colored by category: printable ASCII, other ASCII (such as whitespace and control characters), and non-ASCII. Zero bytes are dimmed.

	- `rainbow`: Decoded text is colored by their first hex digit, so that `00`-`0F`, `10`-`1F` and so on each get their own color. Zero bytes are dimmed.

## Credits

- Original [Hex Editor](https://marketplace.visualstudio.com/items?itemName=ms-vscode.hexeditor) VS Code extension Copyright &copy; Microsoft Corporation
- Rainbow palettes inspired by [_"your hex editor should color-code bytes"_](https://simonomi.dev/blog/color-code-your-bytes/) blogpost by [simonomi](https://github.com/simonomi)
- Color gradients, and braille glyph rendering, both inspired by [this contribution](https://github.com/sharkdp/hexyl/pull/247) by [aticu](https://github.com/aticu) to [hexyl](https://github.com/sharkdp/hexyl)
