const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getString(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function getRequestBody(body) {
  if (typeof body === 'string') {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }

  return body && typeof body === 'object' ? body : {};
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL || 'aravindbusiness7@gmail.com';

  if (!apiKey || !from) {
    console.error('Resend contact form is missing required environment variables.');
    return res.status(503).json({
      success: false,
      message: 'The enquiry service is not configured yet. Please try again later.',
    });
  }

  const body = getRequestBody(req.body);
  const name = getString(body.name, 100);
  const email = getString(body.email, 254);
  const mobile = getString(body.mobile, 50) || 'Not provided';
  const message = getString(body.message, 5_000);

  if (!name || !EMAIL_PATTERN.test(email) || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, a valid email address, and your project details.',
    });
  }

  const subjectName = name.replace(/[\r\n]+/g, ' ');

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `New DevStudioCreations enquiry from ${subjectName}`,
        text: [
          'New website enquiry',
          '',
          `Name: ${name}`,
          `Email: ${email}`,
          `Mobile: ${mobile}`,
          '',
          'Project details:',
          message,
        ].join('\n'),
      }),
    });

    const resendResult = await resendResponse.json().catch(() => ({}));

    if (!resendResponse.ok || !resendResult.id) {
      console.error('Resend failed to send contact email:', resendResponse.status, resendResult);
      return res.status(502).json({
        success: false,
        message: 'We could not send your enquiry. Please try again in a moment.',
      });
    }

    return res.status(200).json({ success: true, id: resendResult.id });
  } catch (error) {
    console.error('Resend contact email request failed:', error);
    return res.status(502).json({
      success: false,
      message: 'We could not send your enquiry. Please try again in a moment.',
    });
  }
}
