import type { INodeProperties, INodePropertyOptions } from 'n8n-workflow';

import { apiBaseUrlPreSendFor } from '../../../../shared/apiUrl';
import { bodyField } from '../../../../shared/typedRouting';
import type { PostPostfachMessagesInput } from '../../../../openApi/IckvPostfach';
import {
	ickvPostfachPostfachOperations,
	ickvPostfachServiceConfig,
} from '../../../../openApi/IckvPostfach';

const operation = ickvPostfachPostfachOperations.postPostfachMessages;
const show = { resource: ['message'], operation: ['create'] };

export const createOption: INodePropertyOptions = {
	name: 'Create',
	value: 'create',
	action: 'Create message',
	description:
		'Create a new message with an entry in the sender outbox and one entry per recipient',
	routing: {
		request: {
			method: operation.method,
			url: `=${operation.path}`,
			headers: { 'Content-Type': 'multipart/form-data' },
		},
		send: { preSend: [apiBaseUrlPreSendFor(ickvPostfachServiceConfig)] },
	},
};

export const createFields: INodeProperties[] = [
	{
		displayName: 'Recipient HCV UID',
		name: 'toUid',
		type: 'string',
		required: true,
		default: '',
		description: 'GUID of the recipient',
		displayOptions: { show },
		routing: bodyField<PostPostfachMessagesInput>('ToUid'),
	},
	{
		displayName: 'Body',
		name: 'body',
		type: 'string',
		required: true,
		typeOptions: { rows: 4 },
		default: '',
		placeholder: 'e.g. "Your request has been processed"',
		displayOptions: { show },
		routing: bodyField<PostPostfachMessagesInput>('Body'),
	},
	{
		displayName: 'Subject Type',
		name: 'subjectType',
		type: 'options',
		default: 'freeText',
		description: 'How the subject is set. Depends on the subject mode of the mailbox.',
		displayOptions: { show },
		options: [
			{
				name: 'Free Text',
				value: 'freeText',
				description: 'Enter the subject as text. Use this if the mailbox uses direct subjects.',
			},
			{
				name: 'Subject Topic',
				value: 'subjectTopic',
				description:
					'Select a subject topic by its ID. Use this if the mailbox uses subject topics.',
			},
		],
	},
	{
		displayName: 'Subject',
		name: 'subject',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. "Update on your request"',
		displayOptions: { show: { ...show, subjectType: ['freeText'] } },
		routing: bodyField<PostPostfachMessagesInput>('Subject'),
	},
	{
		displayName: 'Subject Topic ID',
		name: 'subjectTopicId',
		type: 'string',
		required: true,
		default: '',
		description: 'GUID of the subject topic',
		displayOptions: { show: { ...show, subjectType: ['subjectTopic'] } },
		routing: bodyField<PostPostfachMessagesInput>('SubjectTopicId'),
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show },
		options: [
			{
				displayName: 'Customer Reference',
				name: 'customerReference',
				type: 'string',
				default: '',
				routing: bodyField<PostPostfachMessagesInput>('CustomerReference'),
			},
			{
				displayName: 'Important',
				name: 'isImportant',
				type: 'boolean',
				description: 'Whether the message is marked as important',
				default: false,
				routing: bodyField<PostPostfachMessagesInput>('IsImportant'),
			},
		],
	},
];
