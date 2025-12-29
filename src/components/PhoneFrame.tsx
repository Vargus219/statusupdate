import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Battery, Signal } from 'lucide-react';

interface PhoneFrameProps {
  children: ReactNode;
}

/**
 * PhoneFrame - The primary wrapper component
 * Provides the visual "hardware" (notch, battery status, signal) and manages the system clock
 */
const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  const [time, setTime] = useState(new Date());

  // Update clock every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000); // Update every 60 seconds

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date): string => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${ampm}`;
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen p-4">
      {/* Phone Frame */}
      <div className="relative w-full max-w-md bg-black rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-900">
        {/* Phone Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50 flex items-center justify-center">
          {/* Camera */}
          <div className="w-2 h-2 bg-gray-800 rounded-full mr-3"></div>
          {/* Speaker */}
          <div className="w-12 h-1 bg-gray-800 rounded-full"></div>
        </div>

        {/* Status Bar */}
        <div className="relative bg-gradient-to-b from-gray-900 to-gray-800 text-white px-8 pt-2 pb-1 flex items-center justify-between text-xs z-40">
          {/* Left side - Time */}
          <div className="font-semibold">{formatTime(time)}</div>

          {/* Right side - Signal & Battery */}
          <div className="flex items-center space-x-2">
            <Signal className="w-3 h-3" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Phone Screen Content */}
        <div className="relative bg-white h-[calc(100vh-8rem)] max-h-[700px] overflow-hidden">
          {children}
        </div>

        {/* Home Indicator (iOS style) */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-800 rounded-full"></div>
      </div>
    </div>
  );
};

export default PhoneFrame;
