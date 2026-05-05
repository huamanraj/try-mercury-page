import { create } from 'zustand';

interface CallState {
  status: 'idle' | 'loading' | 'success';
  formData: {
    useCase: string;
    name: string;
    phone: string;
  };
  setFormField: (field: string, value: string) => void;
  submitCallRequest: () => Promise<void>;
  reset: () => void;
}

export const useCallStore = create<CallState>((set, get) => ({
  status: 'idle',
  formData: { useCase: '', name: '', phone: '' },
  
  setFormField: (field, value) => 
    set((state) => ({ 
      formData: { ...state.formData, [field]: value } 
    })),

  submitCallRequest: async () => {
    set({ status: 'loading' });
    
    // Simulate your AI agent API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    set({ status: 'success' });
    
    // Auto-reset the form after 5 seconds
    setTimeout(() => {
      get().reset();
    }, 5000);
  },

  reset: () => set({ 
    status: 'idle', 
    formData: { useCase: '', name: '', phone: '' } 
  })
}));
