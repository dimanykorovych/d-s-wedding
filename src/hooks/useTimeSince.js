import { useEffect, useState } from "react";

const DAY = 1000 * 60 * 60 * 24;

const calculateTimeSince = (startDate) => {
  const difference = Math.max(0, Date.now() - new Date(startDate).getTime());

  return {
    days: Math.floor(difference / DAY),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
};

export const useTimeSince = (startDate) => {
  const [timeSince, setTimeSince] = useState(() => calculateTimeSince(startDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeSince(calculateTimeSince(startDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return timeSince;
};

export default useTimeSince;
