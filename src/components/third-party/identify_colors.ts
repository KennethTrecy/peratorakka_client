import autocolors from "chartjs-plugin-autocolors"

export default function identifyColors(names: string[]): string[] {
	const chart = {
		"data": {
			"datasets": names.map(name => ({ "label": name, "backgroundColor": "" }))
		}
	}

	// @ts-ignore
	autocolors.beforeUpdate(chart, null, {
		"mode": "label"
	})

	return chart.data.datasets.map(info => info.backgroundColor as string)
}
