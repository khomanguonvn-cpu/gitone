import crypto from 'crypto';

export function sortObjDataByKey(object: Record<string, unknown>) {
  return Object.keys(object).sort().reduce((obj: Record<string, unknown>, key) => {
    obj[key] = object[key];
    return obj;
  }, {});
}

export function convertObjToQueryStr(object: Record<string, unknown>) {
  return Object.keys(object).filter((key) => object[key] !== undefined && object[key] !== null)
    .map((key) => `${key}=${object[key]}`).join('&');
}

export function createSignature(data: Record<string, unknown>) {
  const checksumKey = process.env.PAYOS_CHECKSUM_KEY || '';
  const sorted = sortObjDataByKey(data);
  const query = convertObjToQueryStr(sorted);
  return crypto.createHmac('sha256', checksumKey).update(query).digest('hex');
}

export function verifyPayosWebhook(payload: any) {
  const signature = payload?.signature;
  const data = payload?.data;
  if (!signature || !data) return false;
  return createSignature(data) === signature;
}

export async function createPayosLink(params: { orderCode: number; amount: number; description: string; returnUrl: string; cancelUrl: string }) {
  const body = {
    orderCode: params.orderCode,
    amount: params.amount,
    description: params.description.slice(0, 25),
    returnUrl: params.returnUrl,
    cancelUrl: params.cancelUrl
  };
  const signature = createSignature(body);
  const res = await fetch('https://api-merchant.payos.vn/v2/payment-requests', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': process.env.PAYOS_CLIENT_ID || '',
      'x-api-key': process.env.PAYOS_API_KEY || ''
    },
    body: JSON.stringify({ ...body, signature })
  });
  if (!res.ok) throw new Error(`PayOS error ${res.status}`);
  return res.json();
}
