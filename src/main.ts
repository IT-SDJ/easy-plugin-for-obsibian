import { Plugin } from 'obsidian';
import { registerCommands } from './commands';
import { registerEditorContextMenu } from './editor/context-menu';
import { registerTextExpander } from './editor/text-expander';
import {
	DEFAULT_SETTINGS,
	EasyPluginSettingTab,
	EasyPluginSettings,
} from './settings';

export default class EasyPlugin extends Plugin {
	settings!: EasyPluginSettings;

	async onload() {
		await this.loadSettings();

		registerCommands(this);
		registerEditorContextMenu(this);
		registerTextExpander(this);

		this.addSettingTab(new EasyPluginSettingTab(this.app, this));
	}

	async loadSettings() {
		this.settings = Object.assign(
			{},
			DEFAULT_SETTINGS,
			(await this.loadData()) as Partial<EasyPluginSettings>,
		);
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}
