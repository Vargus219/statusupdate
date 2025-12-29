import { ArrowLeft, Play, Lock } from 'lucide-react';
import type { Episode } from '../types';
import { playClick } from '../utils/sounds';

interface EpisodeSelectProps {
  episodes: Episode[];
  onEpisodeSelect: (episode: Episode) => void;
  onBack: () => void;
}

/**
 * EpisodeSelect - Episode selection screen
 */
const EpisodeSelect: React.FC<EpisodeSelectProps> = ({ episodes, onEpisodeSelect, onBack }) => {
  const handleEpisodeClick = (episode: Episode) => {
    if (episode.locked) {
      playClick();
      return;
    }
    playClick();
    onEpisodeSelect(episode);
  };

  const handleBack = () => {
    playClick();
    onBack();
  };

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 shadow-md z-10">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 hover:bg-white hover:bg-opacity-20 rounded-lg px-3 py-2 transition-colors mb-3"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back</span>
        </button>
        <h1 className="text-2xl font-bold">Choose an Episode</h1>
        <p className="text-sm text-blue-100">Select a scenario to explore</p>
      </div>

      {/* Episodes Grid */}
      <div className="p-6 space-y-4">
        {episodes.map((episode, index) => (
          <button
            key={episode.id}
            onClick={() => handleEpisodeClick(episode)}
            disabled={episode.locked}
            className={`w-full text-left rounded-2xl shadow-lg overflow-hidden transition-all transform hover:scale-[1.02] ${
              episode.locked
                ? 'bg-gray-200 cursor-not-allowed opacity-60'
                : 'bg-white hover:shadow-xl'
            }`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full">
                      Episode {index + 1}
                    </span>
                    {episode.locked && (
                      <Lock className="w-4 h-4 text-gray-500" />
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-gray-800 mb-2">{episode.title}</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{episode.description}</p>
                </div>
                {!episode.locked && (
                  <div className="ml-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full p-3 flex-shrink-0">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                )}
              </div>

              {episode.locked && (
                <div className="mt-3 bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
                  <p className="text-xs text-yellow-800">
                    Complete previous episodes to unlock
                  </p>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-6 pt-0">
        <div className="bg-blue-50 rounded-2xl p-4 border-2 border-blue-200">
          <p className="text-sm text-blue-900">
            💡 <strong>Tip:</strong> Each episode teaches different aspects of digital citizenship.
            Your choices impact your stats and relationships!
          </p>
        </div>
      </div>
    </div>
  );
};

export default EpisodeSelect;
