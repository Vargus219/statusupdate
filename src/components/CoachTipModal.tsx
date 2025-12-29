import { X, Lightbulb } from 'lucide-react';
import type { CoachTip } from '../types';
import { playClick } from '../utils/sounds';

interface CoachTipModalProps {
  tip: CoachTip;
  onClose: () => void;
}

/**
 * CoachTipModal - Interstitial educational content
 * Explains the "why" behind the consequences of a specific action
 */
const CoachTipModal: React.FC<CoachTipModalProps> = ({ tip, onClose }) => {
  const handleClose = () => {
    playClick();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-t-2xl relative">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white hover:bg-white hover:bg-opacity-20 rounded-full p-1 transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="bg-yellow-400 rounded-full p-2">
              <Lightbulb className="w-6 h-6 text-yellow-900" />
            </div>
            <h2 className="text-2xl font-bold">{tip.title}</h2>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="prose prose-sm max-w-none">
            {tip.content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-3 text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 pt-0">
          <button
            onClick={handleClose}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default CoachTipModal;
