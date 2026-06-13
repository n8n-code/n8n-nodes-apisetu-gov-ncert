import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovNcertApi implements ICredentialType {
        name = 'N8nDevApisetuGovNcertApi';

        displayName = 'Apisetu Gov Ncert API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovNcert/apisetu-gov-ncert.svg', dark: 'file:../nodes/ApisetuGovNcert/apisetu-gov-ncert.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/ncert/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/ncert/v3',
                        description: 'The base URL of your Apisetu Gov Ncert API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
