/// <reference types="astro/client" />

declare module "country-telephone-data" {
	export interface CountryTelephoneData {
		name: string;
		iso2: string;
		dialCode: string;
		priority: number;
		format?: string;
		hasAreaCodes?: boolean;
	}

	export const allCountries: CountryTelephoneData[];
	export const iso2Lookup: Record<string, number>;
	export const allCountryCodes: Record<string, string[]>;
}
