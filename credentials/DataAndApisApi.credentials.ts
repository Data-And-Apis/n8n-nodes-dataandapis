import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class DataAndApisApi implements ICredentialType {
	name = 'dataAndApisApi';

	displayName = 'Data and APIs API';

	icon: Icon = {
		light: 'file:../icons/dataandapis.svg',
		dark: 'file:../icons/dataandapis.dark.svg',
	};

	documentationUrl = 'https://github.com/Data-And-Apis/n8n-nodes-dataandapis#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your Data and APIs key. Create a free account at dataandapis.com, then select "Generate API Key" on the dashboard.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-Api-Key': '={{$credentials?.apiKey}}',
			},
		},
	};

	// A free call: it checks the key and charges no tokens.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://dataandapis.com',
			url: '/api/v1/account',
			method: 'GET',
		},
	};
}
