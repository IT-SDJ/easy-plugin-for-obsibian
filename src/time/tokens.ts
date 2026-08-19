import { EasyPluginSettings } from '../settings';

export type TimeInsertMode = 'time' | 'date' | 'datetime';

export function getFormatForMode(
	mode: TimeInsertMode,
	settings: EasyPluginSettings,
): string {
	switch (mode) {
		case 'time':
			return settings.timeFormat;
		case 'date':
			return settings.dateFormat;
		case 'datetime':
			return settings.dateTimeFormat;
	}
}
