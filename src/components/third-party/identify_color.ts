import autocolors from "chartjs-plugin-autocolors"

export function identifyColor(name: string): string {
	const chart = {
		"data": {
			"datasets": [
				{
					"label": name,
					"backgroundColor": ""
				}
			]
		}
	}

	// @ts-ignore
	autocolors.beforeUpdate(chart, null, {
		"mode": "label"
	})

	return chart.data.datasets[0].backgroundColor
}
