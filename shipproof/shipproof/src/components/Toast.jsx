import { useEffect } from 'react';
import Icon from './Icon.jsx';

export default function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, 3600);
    return () => clearTimeout(t);
  }, [message]);

  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      {message && (
        <div className="toast">
          <Icon name="send" size={18} />
          {message}
        </div>
      )}
    </div>
  );
}
