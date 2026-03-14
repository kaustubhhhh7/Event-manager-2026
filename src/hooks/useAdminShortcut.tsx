import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const useAdminShortcut = () => {
  const navigate = useNavigate();
  const [, setShiftPresses] = useState<number[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Shift') {
        const now = Date.now();
        
        setShiftPresses((prev) => {
          // Filter out presses older than 1 second
          const recentPresses = prev.filter(time => now - time < 1000);
          const newPresses = [...recentPresses, now];
          
          if (newPresses.length >= 3) {
            navigate('/admin-login');
            return []; // reset after trigger
          }
          
          return newPresses;
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);
};

export default useAdminShortcut;
