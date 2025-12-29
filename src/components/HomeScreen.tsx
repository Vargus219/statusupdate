import { MessageSquare, Play } from 'lucide-react';
import { playClick } from '../utils/sounds';

interface HomeScreenProps {
  onStartClick: () => void;
}

/**
 * HomeScreen - Landing page for the app
 */
const HomeScreen: React.FC<HomeScreenProps> = ({ onStartClick }) => {
  const handleStart = () => {
    playClick();
    onStartClick();
  };

  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-b from-purple-100 to-blue-100 p-8">
      <div className="text-center space-y-6">
        {/* App Icon */}
        <div className="flex justify-center">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-6 shadow-2xl">
            <MessageSquare className="w-20 h-20 text-white" />
          </div>
        </div>

        {/* Title */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Status Update</h1>
          <p className="text-lg text-gray-600">A Digital Citizenship Simulator</p>
        </div>

        {/* Description */}
        <p className="text-gray-700 max-w-md mx-auto leading-relaxed">
          Navigate realistic social dilemmas in a group chat. Your choices shape relationships,
          reputation, and wellbeing. Learn the consequences of digital behavior in a safe space.
        </p>

        {/* Start Button */}
        <button
          onClick={handleStart}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all flex items-center space-x-3 mx-auto"
        >
          <Play className="w-6 h-6" />
          <span>Start Learning</span>
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-500 mt-8">
          Developed to teach empathy and critical thinking in digital spaces
        </p>
      </div>
    </div>
  );
};

export default HomeScreen;
