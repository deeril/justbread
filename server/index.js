import 'dotenv/config';
import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';

const app = express();
const port = Number(process.env.PORT || 3001);
const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(cors({ origin: clientUrl }));
app.post('/api/paystack/webhook', express.raw({ type: 'application/json' }), handleWebhook);
app.use(express.json());

app.get('/api/health', (_request, response) => {
  response.json({ ok: true });
});

app.post('/api/paystack/initialize', async (request, response) => {
  try {
    if (!paystackSecret) {
      return response.status(503).json({ error: 'Paystack secret key is not configured on the server.' });
    }

    const { email, amount, reference, callbackUrl, channels, metadata } = request.body;
    if (!email || !Number.isFinite(amount) || amount <= 0) {
      return response.status(400).json({ error: 'A valid email and amount are required.' });
    }

    const result = await paystackRequest('/transaction/initialize', {
      email,
      amount: Math.round(amount * 100),
      reference,
      callback_url: callbackUrl,
      channels: channels?.length ? channels : ['card', 'bank', 'ussd', 'bank_transfer', 'mobile_money'],
      metadata,
    });

    response.json(result);
  } catch (error) {
    response.status(error.status || 500).json({ error: error.message });
  }
});

app.get('/api/paystack/verify/:reference', async (request, response) => {
  try {
    if (!paystackSecret) {
      return response.status(503).json({ error: 'Paystack secret key is not configured on the server.' });
    }
    const result = await paystackRequest(`/transaction/verify/${encodeURIComponent(request.params.reference)}`);
    response.json(result);
  } catch (error) {
    response.status(error.status || 500).json({ error: error.message });
  }
});

async function paystackRequest(path, body) {
  const result = await fetch(`https://api.paystack.co${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${paystackSecret}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await result.json();
  if (!result.ok || data.status === false) {
    const error = new Error(data.message || 'Paystack request failed.');
    error.status = result.status;
    throw error;
  }
  return data;
}

function handleWebhook(request, response) {
  const signature = request.headers['x-paystack-signature'];
  const webhookSecret = process.env.PAYSTACK_WEBHOOK_SECRET || paystackSecret;
  const expected = crypto
    .createHmac('sha512', webhookSecret || '')
    .update(request.body)
    .digest('hex');

  if (!signature || signature !== expected) {
    return response.sendStatus(401);
  }

  const event = JSON.parse(request.body.toString('utf8'));
  if (event.event === 'charge.success') {
    console.log('Verified Paystack charge:', event.data.reference);
  }
  response.sendStatus(200);
}

app.listen(port, () => {
  console.log(`Paystack API listening on http://localhost:${port}`);
});
