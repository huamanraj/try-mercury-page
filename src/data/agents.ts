export type AgentLanguage = 'en' | 'hi';

export type AgentDefinition = {
  id: string;
  label: string;
  languages: AgentLanguage[];
};

export const agents: AgentDefinition[] = [
  {
    id: 'f0f2a105-928c-4fe5-8f1e-f563a6fcdec0',
    label: 'Outbound Sales / Cold Call',
    languages: ['en'],
  },
  {
    id: '3658306e-1013-4c6b-9ce5-c260ce865714',
    label: 'HR Screening',
    languages: ['en'],
  },
  {
    id: 'e44c204f-8ffb-4778-a10d-74da6f3cc886',
    label: 'Lead Qualification',
    languages: ['en'],
  },
  {
    id: '53046e43-4097-4c12-9a89-11db78b306c7',
    label: 'Customer Support',
    languages: ['en'],
  },
  {
    id: 'b938a95e-910c-42d6-9069-cf5fff4f8ec0',
    label: 'Appointment Scheduling',
    languages: ['en'],
  },
  {
    id: '89a6f4db-d861-411a-8383-33323af8fa7e',
    label: 'Virtual Receptionist',
    languages: ['en'],
  },
  {
    id: '7b26ca2e-f304-4be3-a851-38a677d5b184',
    label: 'Outbound Sales',
    languages: ['hi'],
  },
  {
    id: 'cae3c8af-dbad-4f6d-9332-ec3fbead93d5',
    label: 'Appointment Scheduling',
    languages: ['hi'],
  },
  {
    id: '912bb679-9207-4e84-86c7-ec3fff929c1e',
    label: 'Virtual Receptionist',
    languages: ['hi'],
  },
];

export const DEFAULT_AGENT_ID = agents[0]?.id ?? '';
export const DEFAULT_LANGUAGE: AgentLanguage = 'en';