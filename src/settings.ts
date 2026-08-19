import { App, PluginSettingTab, Setting } from 'obsidian';
import type EasyPlugin from './main';

export interface EasyPluginSettings {
	timeFormat: string;
	dateFormat: string;
	dateTimeFormat: string;
	enableTextShortcuts: boolean;
	enableEditorContextMenu: boolean;
}

export const DEFAULT_SETTINGS: EasyPluginSettings = {
	timeFormat: 'HH:mm',
	dateFormat: 'YYYY-MM-DD',
	dateTimeFormat: 'YYYY-MM-DD HH:mm',
	enableTextShortcuts: true,
	enableEditorContextMenu: true,
};

export class EasyPluginSettingTab extends PluginSettingTab {
	plugin: EasyPlugin;

	constructor(app: App, plugin: EasyPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;

		containerEl.empty();

		new Setting(containerEl)
			.setName('Time format')
			.setDesc('Default format for inserting the current time.')
			.addText((text) =>
				text
					.setPlaceholder(DEFAULT_SETTINGS.timeFormat)
					.setValue(this.plugin.settings.timeFormat)
					.onChange(async (value) => {
						this.plugin.settings.timeFormat =
							value.trim() || DEFAULT_SETTINGS.timeFormat;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName('Date format')
			.setDesc('Default format for inserting the current date.')
			.addText((text) =>
				text
					.setPlaceholder(DEFAULT_SETTINGS.dateFormat)
					.setValue(this.plugin.settings.dateFormat)
					.onChange(async (value) => {
						this.plugin.settings.dateFormat =
							value.trim() || DEFAULT_SETTINGS.dateFormat;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName('Date and time format')
			.setDesc('Default format for inserting the current date and time.')
			.addText((text) =>
				text
					.setPlaceholder(DEFAULT_SETTINGS.dateTimeFormat)
					.setValue(this.plugin.settings.dateTimeFormat)
					.onChange(async (value) => {
						this.plugin.settings.dateTimeFormat =
							value.trim() || DEFAULT_SETTINGS.dateTimeFormat;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName('Text shortcuts')
			.setDesc(
				'Replace {{time}}, {{date}}, {{datetime}}, and {{now:format}} while editing.',
			)
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.enableTextShortcuts)
					.onChange(async (value) => {
						this.plugin.settings.enableTextShortcuts = value;
						await this.plugin.saveSettings();
					}),
			);

		new Setting(containerEl)
			.setName('Editor context menu')
			.setDesc('Show time insertion actions in the Markdown editor context menu.')
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.enableEditorContextMenu)
					.onChange(async (value) => {
						this.plugin.settings.enableEditorContextMenu = value;
						await this.plugin.saveSettings();
					}),
			);
	}
}
