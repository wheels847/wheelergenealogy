const { app } = require('@azure/functions');
const { TableClient } = require('@azure/data-tables');

app.http('unsubscribe', {
  methods: ['POST', 'OPTIONS'],
  authLevel: 'anonymous',
  route: 'unsubscribe',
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

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return { status: 400, jsonBody: { error: 'Enter a valid email address.' } };
    }

    const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
    if (!connectionString) {
      context.log.error('AZURE_STORAGE_CONNECTION_STRING is not configured');
      return { status: 500, jsonBody: { error: 'Request is temporarily unavailable.' } };
    }

    try {
      const crypto = require('node:crypto');
      const table = TableClient.fromConnectionString(connectionString, 'mailinglist');
      const rowKey = crypto.createHash('sha256').update(email).digest('hex');

      await table.updateEntity({
        partitionKey: 'subscribers',
        rowKey,
        Status: 'unsubscribed',
        UnsubscribedAt: new Date().toISOString()
      }, 'Merge').catch((error) => {
        if (error.statusCode !== 404) throw error;
      });

      return { status: 200, jsonBody: { ok: true } };
    } catch (error) {
      context.log.error(error);
      return { status: 500, jsonBody: { error: 'Unsubscribe could not be saved.' } };
    }
  }
});
