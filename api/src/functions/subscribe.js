const { app } = require('@azure/functions');
const { TableClient } = require('@azure/data-tables');
const crypto = require('node:crypto');

function emailKey(email) {
  return crypto.createHash('sha256').update(email).digest('hex');
}

app.http('subscribe', {
  methods: ['POST', 'OPTIONS'],
  authLevel: 'anonymous',
  route: 'subscribe',
  handler: async (request, context) => {
    if (request.method === 'OPTIONS') {
      return { status: 204 };
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return { status: 400, jsonBody: { error: 'Invalid request.' } };
    }

    if (body.website) {
      return { status: 200, jsonBody: { ok: true } };
    }

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return { status: 400, jsonBody: { error: 'Enter a valid email address.' } };
    }

    const consent = body.consent === true;
    if (!consent) {
      return { status: 400, jsonBody: { error: 'Consent is required.' } };
    }

    const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
    if (!connectionString) {
      context.log.error('AZURE_STORAGE_CONNECTION_STRING is not configured');
      return { status: 500, jsonBody: { error: 'Signup is temporarily unavailable.' } };
    }

    try {
      const table = TableClient.fromConnectionString(connectionString, 'mailinglist');
      await table.createTable().catch((error) => {
        if (error.statusCode !== 409) throw error;
      });

      await table.upsertEntity({
        partitionKey: 'subscribers',
        rowKey: emailKey(email),
        Email: email,
        Status: 'subscribed',
        Consent: true,
        SubscribedAt: new Date().toISOString()
      }, 'Replace');

      return { status: 200, jsonBody: { ok: true } };
    } catch (error) {
      context.log.error(error);
      return { status: 500, jsonBody: { error: 'Signup could not be saved.' } };
    }
  }
});
