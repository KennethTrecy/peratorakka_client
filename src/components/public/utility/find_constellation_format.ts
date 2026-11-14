import type {
	PrecisionFormat,
	Formula,
	NumericalToolConfiguration,
	ChartDataFormat
} from "+/entity"

import { CURRENCY_FORMULA_OUTPUT_FORMAT } from "#/entity"

import { fallbackToAcceptableFormulaOutputFormat } from "+/entity"

export default function findConstellationFormat(
	precisionFormats: PrecisionFormat[],
	formulae: Formula[],
	configuration: NumericalToolConfiguration,
	currentCurrencyPrecisionFormat: PrecisionFormat|null,
	constellationName: string
): ChartDataFormat {
	const foundFormula = formulae.find(formula => formula.name === constellationName)
	const isFormulaKnownAsSource = configuration.sources.some(
		source =>
			source.type === "formula"
			&& source.formula_id === foundFormula?.id
	)
	const outputFormat = isFormulaKnownAsSource
		? fallbackToAcceptableFormulaOutputFormat(
			foundFormula?.output_format ?? CURRENCY_FORMULA_OUTPUT_FORMAT
		) : CURRENCY_FORMULA_OUTPUT_FORMAT
	const precisionFormat = isFormulaKnownAsSource
		? precisionFormats.find(precisionFormat => {
			return precisionFormat.id === foundFormula?.precision_format_id
		}) ?? currentCurrencyPrecisionFormat
		: currentCurrencyPrecisionFormat

	return { outputFormat, precisionFormat }
}
