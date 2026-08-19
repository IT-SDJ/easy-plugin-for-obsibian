import { Editor, MarkdownFileInfo, MarkdownView } from 'obsidian';
import type EasyPlugin from '../main';
import { insertCurrentTime } from './insert-current-time';

export function registerCommands(plugin: EasyPlugin): void {
	plugin.addCommand({
		id: 'insert-current-time',
		name: 'Insert current time',
		editorCallback: (editor: Editor, _ctx: MarkdownView | MarkdownFileInfo) => {
			insertCurrentTime(editor, plugin, 'time');
		},
	});

	plugin.addCommand({
		id: 'insert-current-date',
		name: 'Insert current date',
		editorCallback: (editor: Editor, _ctx: MarkdownView | MarkdownFileInfo) => {
			insertCurrentTime(editor, plugin, 'date');
		},
	});

	plugin.addCommand({
		id: 'insert-current-date-and-time',
		name: 'Insert current date and time',
		editorCallback: (editor: Editor, _ctx: MarkdownView | MarkdownFileInfo) => {
			insertCurrentTime(editor, plugin, 'datetime');
		},
	});
}
