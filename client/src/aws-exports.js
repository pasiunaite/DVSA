const backendStackOutputs = require('./be-stack.json');
import { Amplify } from 'aws-amplify';
import { fetchAuthSession } from 'aws-amplify/auth';
import regeneratorRuntime from "regenerator-runtime";

const AwsConfig = {
    Auth: {
        Cognito: {
            identityPoolId: backendStackOutputs.IdentityPoolId,
            userPoolId: backendStackOutputs.UserPoolId,
            userPoolClientId: backendStackOutputs.UserPoolClientId,
        }
    },
    API: {
        REST: {
            ApiGateway: {
                endpoint: backendStackOutputs.ServiceEndpoint,
                region: backendStackOutputs.IdentityPoolId.split(':')[0],
            }
        }
    }
};

const libraryOptions = {
    API: {
        REST: {
            headers: async () => {
                const { tokens } = await fetchAuthSession();
                return { Authorization: tokens.idToken.toString() };
            }
        }
    }
};

const configure = () => Amplify.configure(AwsConfig, libraryOptions);

export default {
    configure
}
