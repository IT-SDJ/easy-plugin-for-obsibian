import { Editor, EditorPosition, MarkdownFileInfo, MarkdownView } from 'obsidian';
import type EasyPlugin from '../main';
import { formatDate } from '../time/formatter';
import { getFormatForMode, TimeInsertMode } from '../time/tokens';

const SHORTCUT_PATTERN = /\{\{(time|date|datetime|now:([^{}]+))\}\}$/;

export function registerTextExpander(plugin: EasyPlugin): void {
	let isReplacing = false;

	plugin.registerEvent(
		plugin.app.workspace.on(
			'editor-change',
			(editor: Editor, _info: MarkdownView | MarkdownFileInfo) => {
				if (isReplacing || !plugin.settings.enableTextShortcuts) {
					return;
				}

				const cursor = editor.getCursor();
				const line = editor.getLine(cursor.line);
				const textBeforeCursor = line.slice(0, cursor.ch);
				const match = textBeforeCursor.match(SHORTCUT_PATTERN);

				if (!match) {
					return;
				}

				const shortcut = match[1];
				if (!shortcut) {
					return;
				}

				const customFormat = match[2];
				const replacement = getShortcutReplacement(shortcut, customFormat, plugin);
				const from: EditorPosition = {
					line: cursor.line,
					ch: cursor.ch - match[0].length,
				};

				isReplacing = true;
				try {
					editor.replaceRange(replacement, from, cursor);
				} finally {
					isReplacing = false;
				}
			},
		),
	);
}

function getShortcutReplacement(
	shortcut: string,
	customFormat: string | undefined,
	plugin: EasyPlugin,
): string {
	if (shortcut.startsWith('now:') && customFormat) {
		return formatDate(new Date(), customFormat.trim());
	}

	return formatDate(
		new Date(),
		getFormatForMode(shortcut as TimeInsertMode, plugin.settings),
	);
}
