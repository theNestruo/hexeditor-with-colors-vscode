/*---------------------------------------------------------
 * Copyright (C) Microsoft Corporation. All rights reserved.
 *--------------------------------------------------------*/

import { expect } from "chai";
import * as vscode from "vscode";
import { HexDocumentEditOp } from "../../shared/hexDocumentModel";
import { HexDocument } from "../hexDocument";
import { getTempFile } from "./util";

describe("HexDocument", () => {
	describe("defaultEditMode", () => {
		const openContext: vscode.CustomDocumentOpenContext = {
			backupId: undefined,
			untitledDocumentData: undefined,
		};

		const setDefaultEditMode = (value: string | undefined) =>
			vscode.workspace
				.getConfiguration("hexeditor")
				.update("defaultEditMode", value, vscode.ConfigurationTarget.Global);

		const openDocument = async () => {
			const uri = await getTempFile(new Uint8Array([1, 2, 3]));
			const { document } = await HexDocument.create(uri, openContext, undefined);
			return document;
		};

		afterEach(() => setDefaultEditMode(undefined));

		it("opens in insert mode when not configured", async () => {
			const document = await openDocument();
			expect(document.editMode).to.equal(HexDocumentEditOp.Insert);
		});

		it("opens in replace mode when configured", async () => {
			await setDefaultEditMode("replace");
			const document = await openDocument();
			expect(document.editMode).to.equal(HexDocumentEditOp.Replace);
		});
	});
});
