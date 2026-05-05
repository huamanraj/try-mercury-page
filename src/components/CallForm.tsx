"use client";

import { useCallStore } from '@/store/useCallStore';
import { Phone, Loader2, Check, ChevronDown } from 'lucide-react';

export default function CallForm() {
  const { status, formData, setFormField, submitCallRequest } = useCallStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitCallRequest();
  };

  return (
    <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
      <div className="max-w-sm w-full mx-auto">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 mb-2">
          Talk to Mercury
        </h1>
        <p className="text-sm text-zinc-500 mb-8 leading-relaxed">
          Experience our AI agent's capabilities firsthand. Fill out the details below to receive an immediate test call.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Use Case Select */}
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Use Case</label>
            <div className="relative">
              <select 
                required 
                value={formData.useCase}
                onChange={(e) => setFormField('useCase', e.target.value)}
                className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 text-sm text-zinc-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition-all cursor-pointer hover:border-zinc-300"
              >
                <option value="" disabled hidden>Select your use case</option>
                <option value="inbound_sales">Inbound Sales</option>
                <option value="outbound_sales">Outbound Sales / Cold Calling</option>
                <option value="support">Customer Support</option>
                <option value="lead_qualification">Lead Qualification</option>
                <option value="scheduling">Appointment Scheduling</option>
                <option value="receptionist">Virtual Receptionist</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                <ChevronDown size={14} />
              </div>
            </div>
          </div>

          {/* Name Input */}
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Full Name</label>
            <input 
              type="text" 
              required 
              value={formData.name}
              onChange={(e) => setFormField('name', e.target.value)}
              placeholder="John Doe" 
              className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 text-sm text-zinc-900 shadow-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition-all hover:border-zinc-300"
            />
          </div>

          {/* Phone Input */}
          <div>
            <label className="block text-sm font-medium text-zinc-900 mb-1.5">Phone Number</label>
            <input 
              type="tel" 
              required 
              value={formData.phone}
              onChange={(e) => setFormField('phone', e.target.value)}
              placeholder="+1 (555) 000-0000" 
              className="w-full bg-white border border-zinc-200 rounded-lg px-3 py-2.5 text-sm text-zinc-900 shadow-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 focus:border-zinc-900 transition-all hover:border-zinc-300"
            />
          </div>

          {/* Dynamic Submit Button */}
          <button 
            type="submit" 
            disabled={status !== 'idle'}
            className={`w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:transform-none ${
              status === 'success' 
                ? 'bg-zinc-100 text-zinc-900 border border-zinc-200' 
                : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-sm disabled:opacity-70'
            }`}
          >
            {status === 'idle' && <><Phone size={16} /> Request Call</>}
            {status === 'loading' && <><Loader2 size={16} className="animate-spin" /> Connecting...</>}
            {status === 'success' && <><Check size={16} /> Call Scheduled</>}
          </button>
        </form>
      </div>
    </div>
  );
}
