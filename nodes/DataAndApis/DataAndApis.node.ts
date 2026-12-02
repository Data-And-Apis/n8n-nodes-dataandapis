import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { resourceDescriptions, resourceOptions } from './resources';

export class DataAndApis implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Data and APIs',
		name: 'dataAndApis',
		icon: {
			light: 'file:../../icons/dataandapis.svg',
			dark: 'file:../../icons/dataandapis.dark.svg',
		},
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Validate VAT numbers, emails and phone numbers, screen sanctions lists and look up business data',
		defaults: {
			name: 'Data and APIs',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'dataAndApisApi',
				required: true,
			},
		],
		requestDefaults: {
			headers: {
				Accept: 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: resourceOptions,
				default: 'vatNumber',
			},
			...resourceDescriptions,
		],
	};
}
