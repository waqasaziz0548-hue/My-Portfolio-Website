import { env } from './env.js';
// Provider abstraction: aiService only calls provider.complete({ system, messages }).
// To switch vendor, return a different object with the same method here.
class ProviderError extends Error {}
export function createOpenAICompatibleProvider(cfg = env.ai) {
  return {
    async complete({ system, messages }) {
      if (!cfg.key) throw new ProviderError('AI_API_KEY is not configured');
      const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 20000);
      try {
        const r = await fetch(`${cfg.baseUrl}/chat/completions`, {
          method: 'POST', signal: ctrl.signal,
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.key}` },
          body: JSON.stringify({ model: cfg.model, temperature: 0.3, max_tokens: 400, messages: [{ role: 'system', content: system }, ...messages] }),
        });
        if (!r.ok) throw new ProviderError(`Provider responded with HTTP ${r.status}`);
        const text = (await r.json()).choices?.[0]?.message?.content;
        if (!text) throw new ProviderError('Provider returned an empty reply');
        return String(text).trim();
      } finally { clearTimeout(timer); }
    },
  };
}
export const getProvider = () => createOpenAICompatibleProvider();
