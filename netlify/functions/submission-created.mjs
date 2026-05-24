import { randomUUID } from 'node:crypto';

const ASSESSMENT_FORM_NAME = 'assessment';

export async function handler(event) {
  const correlationId = `netlify-submission-${randomUUID()}`;

  try {
    const body = parseBody(event.body ?? event);
    const submission = body.payload ?? body;
    const formName = submission.form_name ?? submission.formName ?? submission.data?.['form-name'];

    if (formName !== ASSESSMENT_FORM_NAME) {
      return jsonResponse(200, {
        status: 'ignored',
        reason: `Form "${formName ?? 'unknown'}" is not forwarded by this function.`,
        correlationId
      });
    }

    const webhookUrl = process.env.SPOT_GAP_ENGINE_WEBHOOK_URL;
    const webhookSecret = process.env.SPOT_GAP_ENGINE_WEBHOOK_SECRET;

    if (!webhookUrl || !webhookSecret) {
      console.error('Spot the Gap forwarder is missing required environment variables.', {
        hasWebhookUrl: Boolean(webhookUrl),
        hasWebhookSecret: Boolean(webhookSecret),
        correlationId
      });

      return jsonResponse(500, {
        status: 'error',
        message: 'Spot the Gap forwarding is not configured.',
        correlationId
      });
    }

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-visible-gap-secret': webhookSecret,
        'x-correlation-id': correlationId
      },
      body: JSON.stringify(body)
    });
    const responseText = await response.text();

    console.log('Spot the Gap assessment forwarded.', {
      correlationId,
      formName,
      submissionId: submission.id ?? submission.submissionId ?? submission.submission_id,
      engineStatus: response.status
    });

    if (!response.ok) {
      console.error('Spot the Gap engine rejected forwarded assessment.', {
        correlationId,
        engineStatus: response.status,
        engineResponse: truncate(responseText)
      });
    }

    return jsonResponse(response.ok ? 200 : 502, {
      status: response.ok ? 'forwarded' : 'forward_failed',
      correlationId,
      engineStatus: response.status,
      engineResponse: safeJson(responseText) ?? truncate(responseText)
    });
  } catch (error) {
    console.error('Spot the Gap submission forwarder failed.', {
      correlationId,
      error: error.message
    });

    return jsonResponse(500, {
      status: 'error',
      message: 'Spot the Gap submission forwarder failed.',
      correlationId
    });
  }
}

function parseBody(body) {
  if (!body) {
    return {};
  }

  if (typeof body === 'object') {
    return body;
  }

  return JSON.parse(body);
}

function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  };
}

function safeJson(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function truncate(value, maxLength = 1000) {
  if (!value) {
    return '';
  }

  return value.length > maxLength ? `${value.slice(0, maxLength)}...` : value;
}
