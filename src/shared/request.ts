import { apiBasePathLabel, apiBaseUrlLabel, checkInCredentialHint } from './apiUrlLabels';

/** Accepts only absolute HTTP(S) URLs. */
export function validateApiBaseUrl(apiBaseUrl: string): string {
	if (URL.canParse(apiBaseUrl)) {
		const url = new URL(apiBaseUrl);
		if (url.protocol === 'http:' || url.protocol === 'https:') {
			return apiBaseUrl;
		}
	}

	throw new Error(
		`'${apiBaseUrlLabel}' must be an absolute HTTP or HTTPS URL, e.g. https://example.com. ${checkInCredentialHint()}`,
	);
}

/** Accepts only absolute API base paths. */
export function validateApiBasePath(apiBasePath: string): string {
	if (apiBasePath.startsWith('/')) return apiBasePath;
	throw new Error(`'${apiBasePathLabel}' must start with a slash. ${checkInCredentialHint()}`);
}
