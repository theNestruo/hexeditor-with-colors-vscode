## 3.0.0

- Rebased on post-v1.12 (1.12.0 - December 1, 2026)
- Changes from `ms-vscode:hexeditor`:
	- Remove telemetry
	- Added gradient color scheme: Bytes are gradient colored
	- Added braille decoded text encoding: Printable ASCII characters and braille glyphs based on the byte value
	- Added separate options to be able to use different color schemes in hex and decoded text

## 2.2.0

- Maintenance release

## 2.1.0

- Improve Braille representation

## 2.0.0

- Initial release as `theNestruo:hexeditor-with-colors`
- Changes from `ms-vscode:hexeditor`:
	- Reduce decoded text cell width
	- Add "Open in Hex Editor" command
	- Remove telemetry
	- Add rendering styles: colors for both bytes and decoded text, and glyphs for decoded text
	- Update dependencies
