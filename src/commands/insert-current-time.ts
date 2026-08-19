import { Editor } from 'obsidian';
import type EasyPlugin from '../main';
import { formatDate } from '../time/formatter';
import { getFormatForMode, TimeInsertMode } from '../time/tokens';

export function insertCurrentTime(
	editor: Editor,
	plugin: EasyPlugin,
	mode: TimeInsertMode,
): void {
	const format = getFormatForMode(mode, plugin.settings);
	editor.replaceSelection(formatDate(new Date(), format));
}
