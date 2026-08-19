const FORMAT_TOKEN_PATTERN = /YYYY|YY|MM|M|DD|D|HH|H|mm|m|ss|s/g;

export function formatDate(date: Date, format: string): string {
	const values: Record<string, string> = {
		YYYY: date.getFullYear().toString(),
		YY: pad(date.getFullYear() % 100),
		MM: pad(date.getMonth() + 1),
		M: (date.getMonth() + 1).toString(),
		DD: pad(date.getDate()),
		D: date.getDate().toString(),
		HH: pad(date.getHours()),
		H: date.getHours().toString(),
		mm: pad(date.getMinutes()),
		m: date.getMinutes().toString(),
		ss: pad(date.getSeconds()),
		s: date.getSeconds().toString(),
	};

	return format.replace(FORMAT_TOKEN_PATTERN, (token) => values[token] ?? token);
}

function pad(value: number): string {
	return value.toString().padStart(2, '0');
}
