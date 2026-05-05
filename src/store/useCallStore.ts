import { create } from 'zustand';
import { DEFAULT_AGENT_ID, DEFAULT_LANGUAGE } from '@/data/agents';

interface CallState {
  status: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
  formData: {
    agentId: string;
    language: string;
    name: string;
    phone: string;
  };
  setFormField: (field: string, value: string) => void;
  submitCallRequest: () => Promise<void>;
  reset: () => void;
}

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 1000;

function getRateLimitData() {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem('callRateLimit');
    if (!stored) return null;
    const data = JSON.parse(stored);
    if (Date.now() > data.resetAt) return null;
    return data;
  } catch {
    return null;
  }
}

function setRateLimitData(count: number, resetAt: number) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('callRateLimit', JSON.stringify({ count, resetAt }));
}

export const useCallStore = create<CallState>((set, get) => ({
  status: 'idle',
  error: null,
  formData: {
    agentId: DEFAULT_AGENT_ID,
    language: DEFAULT_LANGUAGE,
    name: '',
    phone: '',
  },
  
  setFormField: (field, value) => 
    set((state) => ({ 
      formData: { ...state.formData, [field]: value } 
    })),

submitCallRequest: async () => {
    const now = Date.now();
    const rateData = getRateLimitData();
    
    if (rateData && rateData.count >= RATE_LIMIT) {
      const waitSeconds = Math.ceil((rateData.resetAt - now) / 1000);
      set({ 
        status: 'error', 
        error: `Too many requests. Please wait ${waitSeconds}s and try again.` 
      });
      return;
    }

    set({ status: 'loading' });
    
    try {
      const { formData } = get();
      const response = await fetch('/api/call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: formData.agentId,
          to: formData.phone,
          name: formData.name,
          language: formData.language,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Call request failed');
      }

      set({ status: 'success' });
      
      const newCount = rateData ? rateData.count + 1 : 1;
      setRateLimitData(newCount, now + RATE_WINDOW_MS);

      setTimeout(() => {
        get().reset();
      }, 5000);
    } catch (error) {
      console.error('Call request failed', error);
      set({ 
        status: 'error', 
        error: error instanceof Error ? error.message : 'An unexpected error occurred' 
      });
    }
  },

  reset: () => set({ 
    status: 'idle', 
    error: null,
    formData: {
      agentId: DEFAULT_AGENT_ID,
      language: DEFAULT_LANGUAGE,
      name: '',
      phone: '',
    },
  })
}));
