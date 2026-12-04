import type {
	IExecuteFunctions,
	IHookFunctions,
	ITriggerFunctions,
	IWebhookFunctions,
} from 'n8n-workflow';

/** n8n contexts supported by custom action, trigger, and webhook handlers. */
export type ApiServiceContext =
	| IExecuteFunctions
	| IHookFunctions
	| ITriggerFunctions
	| IWebhookFunctions;

/** Successful HTTP response data returned by an endpoint service. */
export interface ApiServiceResponse<TBody = unknown> {
	body?: TBody;
	statusCode?: number;
}

/** Maps an n8n node parameter to credential types for selectable auth variants. */
export interface ApiServiceCredentialVariants {
	parameterName: string;
	defaultVariant: string;
	variants: Record<string, string>;
}

/** Runtime configuration generated from the API and node definitions. */
export interface ApiServiceConfig {
	apiBaseUrlCredentialType: string;
	apiBasePathField: string;
	apiBasePath: string;
	credentialTypes: Record<string, string | ApiServiceCredentialVariants>;
}

/** Flat path and query parameters, plus separate headers and request body. */
export interface ApiServiceValues<TBody = unknown> {
	[parameter: string]: unknown;
	header?: Record<string, unknown>;
	body?: TBody;
}
