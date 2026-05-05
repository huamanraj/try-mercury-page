import { agents, AgentLanguage } from '@/data/agents';

type CallRequestBody = {
  agentId?: string;
  to?: string;
  name?: string;
  language?: string;
};

export async function POST(request: Request) {
  const apiKey = process.env.ZOOP_API_KEY;

  if (!apiKey) {
    return Response.json({ error: 'Missing server API key' }, { status: 500 });
  }

  let body: CallRequestBody;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { agentId, to, name, language } = body;

  if (!agentId || !to) {
    return Response.json({ error: 'agentId and to are required' }, { status: 400 });
  }

  const agent = agents.find((item) => item.id === agentId);
  if (!agent) {
    return Response.json({ error: 'Unknown agent' }, { status: 400 });
  }

  const normalizedLanguage: AgentLanguage = agent.languages.includes(language as AgentLanguage)
    ? (language as AgentLanguage)
    : agent.languages[0];

  const payload = {
    to,
    metadata: {
      source: 'external-server',
      campaign: 'Appointment Scheduling hi',
      prompt_variables: {
        name: name || 'Customer',
      },
    },
    language: normalizedLanguage,
    max_attempts: 1,
    retry_delay_minutes: 120,
  };

  const upstreamResponse = await fetch(
    `https://zoop.revoak.com/v1/org/agents/${agentId}/calls`,
    {
      method: 'POST',
      headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    }
  );

  const contentType = upstreamResponse.headers.get('content-type') || '';
  const responseBody = contentType.includes('application/json')
    ? await upstreamResponse.json()
    : await upstreamResponse.text();

  if (!upstreamResponse.ok) {
    return Response.json(
      { error: 'Upstream request failed', details: responseBody },
      { status: upstreamResponse.status }
    );
  }

  return Response.json(responseBody);
}
