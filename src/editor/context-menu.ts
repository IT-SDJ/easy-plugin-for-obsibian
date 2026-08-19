import { Editor, MarkdownFileInfo, MarkdownView, Menu } from 'obsidian';
import type EasyPlugin from '../main';
import { insertCurrentTime } from '../commands/insert-current-time';

export function registerEditorContextMenu(plugin: EasyPlugin): void {
	plugin.registerEvent(
		plugin.app.workspace.on(
			'editor-menu',
			(
				menu: Menu,
				editor: Editor,
				_info: MarkdownView | MarkdownFileInfo,
			) => {
				if (!plugin.settings.enableEditorContextMenu) {
					return;
				}

				menu.addSeparator();

				menu.addItem((item) => {
					item
						.setTitle('Insert current time')
						.setIcon('clock')
						.onClick(() => insertCurrentTime(editor, plugin, 'time'));
				});

				menu.addItem((item) => {
					item
						.setTitle('Insert current date')
						.setIcon('calendar')
						.onClick(() => insertCurrentTime(editor, plugin, 'date'));
				});

				menu.addItem((item) => {
					item
						.setTitle('Insert current date and time')
						.setIcon('calendar-clock')
						.onClick(() => insertCurrentTime(editor, plugin, 'datetime'));
				});
			},
		),
	);
}
