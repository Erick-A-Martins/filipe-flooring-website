import { Amplify } from "aws-amplify";

const userPoolId = import.meta.env.VITE_COGNITO_USER_POOL_ID;
const userPoolClientId = import.meta.env.VITE_COGNITO_CLIENT_ID;
const domain = import.meta.env.VITE_COGNITO_DOMAIN;

if (userPoolId && userPoolClientId && domain) {
    Amplify.configure({
        Auth: {
            Cognito: {
                userPoolId,
                userPoolClientId,
                loginWith: {
                    oauth: {
                        domain,
                        scopes: ["openid", "email"],
                        redirectSignIn: [`${window.location.origin}/admin/reviews`],
                        redirectSignOut: [`${window.location.origin}/admin/reviews`],
                        responseType: "code",
                    },
                },
            },
        },
    });
}
