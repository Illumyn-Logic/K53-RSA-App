import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { localDateKey } from '@/utils/dates';

export function useToday() {
  const [today, setToday] = useState(localDateKey);
  useEffect(() => {
    const update = () => setToday(localDateKey());
    const timer = setInterval(update, 60000);
    const subscription = AppState.addEventListener('change', update);
    return () => { clearInterval(timer); subscription.remove(); };
  }, []);
  return today;
}
