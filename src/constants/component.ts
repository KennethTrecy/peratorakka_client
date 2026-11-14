import type { Currency, Account, Modifier, CashFlowActivity } from "+/entity"
import type { BufferDelayConfiguration } from "+/component"

export const UNKNOWN_OPTION = "unknown"

export const UNKNOWN_CURRENCY: Currency = {
	"id": 0,
	"precision_format_id": 0,
	"code": "???",
	"name": "Unknown",
	"created_at": "",
	"updated_at": "",
	"deleted_at": null
}

export const UNKNOWN_ACCOUNT: Account = {
	"id": 0,
	"name": "Unknown",
	"description": "Either the associated account is still loading or not yet created.",
	"currency_id": 0,
	"kind": "unknown",
	"created_at": "",
	"updated_at": "",
	"deleted_at": null
}

export const UNKNOWN_MODIFIER: Modifier = {
	"id": 0,
	"name": "Unknown",
	"description": "Either the associated modifier is still loading or not yet created.",
	"kind": "unknown",
	"action": "unknown",
	"created_at": "",
	"updated_at": "",
	"deleted_at": null
}

export const ANY_CURRENCY: Currency = {
	"id": 0,
	"precision_format_id": 0,
	"name": "Any Currency",
	"code": "---",
	"created_at": "",
	"updated_at": "",
	"deleted_at": null
}

export const ANY_ACCOUNT: Account = {
	"id": 0,
	"name": "Any Account",
	"description": "To be used as choice on filtering by accounts.",
	"currency_id": 0,
	"kind": "unknown",
	"created_at": "",
	"updated_at": "",
	"deleted_at": null
}

export const ANY_MODIFIER: Modifier = {
	"id": 0,
	"name": "Any Modifier",
	"description": "To be used as choice on filtering by modifiers",
	"kind": "unknown",
	"action": "unknown",
	"created_at": "",
	"updated_at": "",
	"deleted_at": null
}

export const EMPTY_AMOUNT = "0.00"

export const DEFAULT_MINIMUM_FRACTION_DIGITS = 2
export const DEFAULT_MAXIMUM_FRACTION_DIGITS = 12

export const FINANCIAL_ENTRY_INPUT_TOTAL_ONLY = "total_only"
export const FINANCIAL_ENTRY_INPUT_PRICE_ONLY = "price_only"
export const FINANCIAL_ENTRY_INPUT_QUANTITY_ONLY = "quantity_only"
export const FINANCIAL_ENTRY_INPUT_TOTAL_AND_QUANTITY = "total_and_quantity"
export const FINANCIAL_ENTRY_INPUT_PRICE_AND_QUANTITY = "price_and_quantity"
export const FINANCIAL_ENTRY_INPUT_PRICE_AND_TOTAL = "price_and_total"

export const compoundFinancialEntryInputMethods = [
	FINANCIAL_ENTRY_INPUT_TOTAL_AND_QUANTITY,
	FINANCIAL_ENTRY_INPUT_PRICE_AND_QUANTITY,
	FINANCIAL_ENTRY_INPUT_PRICE_AND_TOTAL
] as const

export const acceptableFinancialEntryInputMethods = [
	FINANCIAL_ENTRY_INPUT_TOTAL_ONLY,
	FINANCIAL_ENTRY_INPUT_PRICE_ONLY,
	FINANCIAL_ENTRY_INPUT_QUANTITY_ONLY,
	FINANCIAL_ENTRY_INPUT_TOTAL_AND_QUANTITY,
	FINANCIAL_ENTRY_INPUT_PRICE_AND_QUANTITY,
	FINANCIAL_ENTRY_INPUT_PRICE_AND_TOTAL
] as const

export const CENSORSHIP_OBSECURED_ACCOUNT_ONLY = "censored_obsecured_account_only"
export const CENSORSHIP_OBSECURED_AMOUNT_ONLY = "censored_obsecured_amount_only"
export const CENSORSHIP_OBSECURED_QUANTITY_ONLY = "censored_obsecured_quantity_only"
export const CENSORSHIP_OBSECURED_AFFECTED_NUMBERS = "censored_obsecured_affected_numbers"
export const CENSORSHIP_OBSECURED_ACCOUNT_AND_AFFECTED_NUMBERS
	= "censored_obsecured_account_and_affected_numbers"
export const CENSORSHIP_HIDE_ACCOUNT_AND_AFFECTED_NUMBERS
	= "censored_hide_account_and_affected_numbers"

export const censorshipVariants = [
	CENSORSHIP_OBSECURED_ACCOUNT_ONLY,
	CENSORSHIP_OBSECURED_AMOUNT_ONLY,
	CENSORSHIP_OBSECURED_QUANTITY_ONLY,
	CENSORSHIP_OBSECURED_AFFECTED_NUMBERS,
	CENSORSHIP_OBSECURED_ACCOUNT_AND_AFFECTED_NUMBERS,
	CENSORSHIP_HIDE_ACCOUNT_AND_AFFECTED_NUMBERS
] as const
