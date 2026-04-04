import { useState, useEffect } from 'react';
import { Clock, PartyPopper } from 'lucide-react';
import { getCountdown } from '../../utils/helpers';

export default function CountdownTimer({ targetDate }) {
  const [countdown, setCountdown] = useState(() => getCountdown(targetDate));

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown(targetDate)), 60000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (countdown.passed) {
    return (
      <div className="flex items-center gap-2 text-green-600">
        <PartyPopper size={18} />
        <span className="text-sm font-bold">GO-LIVE COMPLETE!</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 text-gray-700">
      <Clock size={16} className="text-blue-500" />
      <span className="text-sm">
        <span className="font-bold text-blue-600">{countdown.days}</span> хоног{' '}
        <span className="font-bold text-blue-600">{countdown.hours}</span> цаг үлдсэн
      </span>
    </div>
  );
}
