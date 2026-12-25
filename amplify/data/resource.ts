import { a, defineData, defineFunction, type ClientSchema } from '@aws-amplify/backend';

const helloHandler = defineFunction({ entry: './hello/handler.ts' });

const schema = a.schema({
  hello: a
    .query()
    .returns(a.string())
    .authorization((allow) => [allow.publicApiKey()])
    .handler(a.handler.function(helloHandler)),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: { expiresInDays: 365 },
  },
});
