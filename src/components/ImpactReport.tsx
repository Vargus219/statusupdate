import { ArrowLeft, TrendingUp, TrendingDown, Minus, Heart, Battery, Star } from 'lucide-react';
import type { Stats, Archetype, ReportConfig } from '../types';
import { playClick } from '../utils/sounds';

interface ImpactReportProps {
  stats: Stats;
  archetypeCount: { [key in Archetype]: number };
  reportConfig: ReportConfig;
  onBack: () => void;
}

/**
 * ImpactReport - Data-driven summary screen
 * Analyzes player behavior based on their dominant Archetype
 */
const ImpactReport: React.FC<ImpactReportProps> = ({
  stats,
  archetypeCount,
  reportConfig,
  onBack,
}) => {
  // Determine dominant archetype
  const dominantArchetype = (Object.keys(archetypeCount) as Archetype[]).reduce((a, b) =>
    archetypeCount[a] > archetypeCount[b] ? a : b
  );

  const archetypeInfo = reportConfig.archetypeDescriptions[dominantArchetype];

  const handleBack = () => {
    playClick();
    onBack();
  };

  // Helper to get metric description based on value
  const getMetricDescription = (
    value: number,
    config: { lowDescription: string; medDescription: string; highDescription: string }
  ) => {
    if (value < 30) return config.lowDescription;
    if (value <= 70) return config.medDescription;
    return config.highDescription;
  };

  // Helper to get trend icon
  const getTrendIcon = (value: number) => {
    if (value < 40) return <TrendingDown className="w-5 h-5 text-red-500" />;
    if (value > 60) return <TrendingUp className="w-5 h-5 text-green-500" />;
    return <Minus className="w-5 h-5 text-yellow-500" />;
  };

  // Helper to get color based on value
  const getBarColor = (value: number) => {
    if (value < 30) return 'bg-red-500';
    if (value <= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="h-full overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 shadow-md z-10">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 hover:bg-white hover:bg-opacity-20 rounded-lg px-3 py-2 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Episodes</span>
        </button>
        <h1 className="text-2xl font-bold mt-3">{reportConfig.title}</h1>
      </div>

      <div className="p-6 space-y-6">
        {/* Archetype Section */}
        {archetypeInfo && (
          <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-purple-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-purple-100 rounded-full p-3">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{archetypeInfo.title}</h2>
                <p className="text-sm text-gray-600">Your Digital Citizenship Profile</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">{archetypeInfo.description}</p>

            {archetypeInfo.consequences.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Potential Consequences:</h3>
                <ul className="space-y-2">
                  {archetypeInfo.consequences.map((consequence, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-purple-600 mt-1">•</span>
                      <span className="text-gray-700 text-sm">{consequence}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Your Stats</h2>

          {/* Social Battery */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Battery className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-800">
                  {reportConfig.metrics.socialBattery.label}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                {getTrendIcon(stats.socialBattery)}
                <span className="font-bold text-lg">{stats.socialBattery}</span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div
                className={`h-3 rounded-full transition-all ${getBarColor(stats.socialBattery)}`}
                style={{ width: `${stats.socialBattery}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">
              {getMetricDescription(stats.socialBattery, reportConfig.metrics.socialBattery)}
            </p>
          </div>

          {/* Reputation */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-800">
                  {reportConfig.metrics.reputation.label}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                {getTrendIcon(stats.reputation)}
                <span className="font-bold text-lg">{stats.reputation}</span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div
                className={`h-3 rounded-full transition-all ${getBarColor(stats.reputation)}`}
                style={{ width: `${stats.reputation}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">
              {getMetricDescription(stats.reputation, reportConfig.metrics.reputation)}
            </p>
          </div>

          {/* Relationships */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Heart className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-800">Relationships</span>
            </div>
            <div className="space-y-3">
              {Object.entries(stats.relationships).map(([character, value]) => (
                <div key={character}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">
                      {reportConfig.relationshipLabels[character] || character}
                    </span>
                    <span className="text-sm font-bold">{value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${getBarColor(value)}`}
                      style={{ width: `${value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Key Takeaways */}
        {reportConfig.keyTakeaways.length > 0 && (
          <div className="bg-blue-50 rounded-2xl shadow-lg p-6 border-2 border-blue-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Key Takeaways</h2>
            <ul className="space-y-3">
              {reportConfig.keyTakeaways.map((takeaway, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold">{index + 1}</span>
                  </div>
                  <span className="text-gray-700">{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImpactReport;
