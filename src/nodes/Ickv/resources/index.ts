import type { INodeProperties } from 'n8n-workflow';

import { contactEntryProperties, contactEntryResource } from './contactEntry';
import { messageProperties, messageResource } from './message';
import { ticketProperties, ticketResource } from './ticket';

export const resourceProperties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [contactEntryResource, messageResource, ticketResource],
		default: ticketResource.value,
	},
	...contactEntryProperties,
	...messageProperties,
	...ticketProperties,
];
