// hooks/useAutomations.ts
import useSWR from 'swr';
export const useAutomations = () => {
  const { data, error } = useSWR('/api/automations', (url: string) => fetch(url).then(r => r.json()));
  return { automations: data ?? [], loading: !error && !data, error };
};

