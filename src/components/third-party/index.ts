import Fraction from "fraction.js"
import { Chart as ChartJS } from "chart.js"

import type { PrecisionFormat, Currency, ItemDetail } from "+/entity"

import { DEFAULT_MINIMUM_FRACTION_DIGITS, DEFAULT_MAXIMUM_FRACTION_DIGITS } from "#/component"
import { DARK_MODE } from "#/theme"

import identifyColors from "!/identify_colors"
import drawSlice from "!/pie/draw_slice"
import makePieArcAngles from "!/pie/make_pie_arc_angles"
import makeArcPath from "!/pie/make_arc_path"

export {
	identifyColors,
	drawSlice,
	makePieArcAngles,
	makeArcPath
}

export function formatAmount(
	precisionFormat: PrecisionFormat | undefined,
	currency: Currency | undefined,
	amount: string
) {
	return makeFormattedAmount(precisionFormat, currency, amount)
}

export function makeFormattedAmount(
	precisionFormat: PrecisionFormat | undefined,
	currency: Currency | undefined,
	amount: string
): string {
	return `${currency?.code ?? "---"} ${makeRawFormattedNumber(precisionFormat, amount)}`
}

export function makeFormattedQuantity(
	precisionFormat: PrecisionFormat | undefined,
	itemDetail: ItemDetail | undefined,
	amount: string
): string {
	return `${makeRawFormattedNumber(precisionFormat, amount)} ${itemDetail?.unit ?? "---"}`
}

export function makeRawFormattedNumber(
	precisionFormat: PrecisionFormat | undefined,
	amount: string
): string {
	const minimumFractionDigits = precisionFormat?.minimum_presentational_precision
		?? DEFAULT_MINIMUM_FRACTION_DIGITS
	const maximumFractionDigits = precisionFormat?.maximum_presentational_precision
		?? DEFAULT_MAXIMUM_FRACTION_DIGITS

	const untrimmedAmount = (
		+(new Fraction(amount))
		.round(maximumFractionDigits)
		.toString(maximumFractionDigits)
	).toLocaleString("en-US", {
		"useGrouping": "true",
		"minimumFractionDigits": minimumFractionDigits,
		"maximumFractionDigits": maximumFractionDigits
	}).replaceAll(",", " ")

	const trimmedAmount = untrimmedAmount.split(".")
	const whole = trimmedAmount[0]
	let rawFraction = trimmedAmount[1] ?? ""
	rawFraction = `${rawFraction}${
		Array(Math.max(maximumFractionDigits - rawFraction.length, 0)).fill("-").join("")
	}`
	rawFraction = rawFraction.length === 0
		? ""
		: `.${rawFraction}`

	const formattedAmount = `${whole}${rawFraction}`

	return formattedAmount
}

export function addAmount(addend: string, adder: string): string {
	return new Fraction(addend).add(adder).toFraction()
}

export function subtractAmount(subtrahend: string, minuend: string): string {
	return new Fraction(subtrahend).sub(minuend).toFraction()
}

export function multiplyAmount(multiplicand: string, multiplier: string): string {
	// @ts-ignore
	Fraction.REDUCE = true;
	return new Fraction(multiplicand).mul(multiplier).toFraction()
}

export function divideAmount(dividend: string, divisor: string): string {
	// @ts-ignore
	Fraction.REDUCE = true;
	try {
		return new Fraction(dividend).div(divisor).toFraction()
	} catch(error) {
		console.error("Division error: ", error)
		console.log(`Dividend: ${dividend}`)
		console.log(`Divisor: ${divisor}`)
		return "0"
	}
}

export function setMode(modeName: string): void {
	const mustUseDarkMode = modeName === DARK_MODE

	ChartJS.defaults.color = mustUseDarkMode
		? "#DDD"
		: "#222"
	ChartJS.defaults.borderColor = mustUseDarkMode
		? "#222"
		: "#DDD"
}

export { default as makeChartExtent } from "!/line/make_chart_extent"
export { default as makePlotGeometry } from "!/line/make_plot_geometry"
export { default as makeLineRuns } from "!/line/make_line_runs"
export { default as drawPoint } from "!/line/draw_point"
