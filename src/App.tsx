import { useState } from 'react';
import PhoneFrame from './components/PhoneFrame';
import HomeScreen from './components/HomeScreen';
import EpisodeSelect from './components/EpisodeSelect';
import ChatInterface from './components/ChatInterface';
import ImpactReport from './components/ImpactReport';
import type { View, Episode, Stats, Archetype, Impact } from './types';
import { INITIAL_STATS } from './types';
import { episodes } from './data/scenarios';

/**
 * App - The orchestrator
 * Manages navigation, global stats, and episode flow
 */
function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [stats, setStats] = useState<Stats>(INITIAL_STATS);
  const [archetypeCount, setArchetypeCount] = useState<{ [key in Archetype]: number }>({
    upstander: 0,
    accountable: 0,
    colluder: 0,
    violator: 0,
    bystander: 0,
  });

  // Navigation handlers
  const handleStartClick = () => {
    setCurrentView('episode_select');
  };

  const handleEpisodeSelect = (episode: Episode) => {
    setCurrentEpisode(episode);
    // Reset stats for new episode
    setStats(INITIAL_STATS);
    setArchetypeCount({
      upstander: 0,
      accountable: 0,
      colluder: 0,
      violator: 0,
      bystander: 0,
    });
    setCurrentView('game');
  };

  const handleBackToEpisodes = () => {
    setCurrentEpisode(null);
    setCurrentView('episode_select');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  const handleEpisodeEnd = (finalArchetype?: string) => {
    // Increment archetype count if provided
    if (finalArchetype && finalArchetype in archetypeCount) {
      setArchetypeCount((prev) => ({
        ...prev,
        [finalArchetype]: prev[finalArchetype as Archetype] + 1,
      }));
    }
    setCurrentView('impact_report');
  };

  const handleStatsUpdate = (impact: Impact) => {
    setStats((prev) => {
      const newStats = { ...prev };

      // Apply social battery impact
      if (impact.socialBattery !== undefined) {
        newStats.socialBattery = Math.max(
          0,
          Math.min(100, prev.socialBattery + impact.socialBattery)
        );
      }

      // Apply reputation impact
      if (impact.reputation !== undefined) {
        newStats.reputation = Math.max(0, Math.min(100, prev.reputation + impact.reputation));
      }

      // Apply relationship impacts
      if (impact.relationships) {
        newStats.relationships = { ...prev.relationships };
        Object.entries(impact.relationships).forEach(([character, change]) => {
          if (character in newStats.relationships) {
            newStats.relationships[character] = Math.max(
              0,
              Math.min(100, newStats.relationships[character] + change)
            );
          }
        });
      }

      return newStats;
    });

    // Track archetype if present in the impact (from choice)
    // This is handled separately in handleEpisodeEnd for final archetype
  };

  return (
    <PhoneFrame>
      {currentView === 'home' && <HomeScreen onStartClick={handleStartClick} />}

      {currentView === 'episode_select' && (
        <EpisodeSelect
          episodes={episodes}
          onEpisodeSelect={handleEpisodeSelect}
          onBack={handleBackToHome}
        />
      )}

      {currentView === 'game' && currentEpisode && (
        <ChatInterface
          episode={currentEpisode}
          onEpisodeEnd={handleEpisodeEnd}
          onBack={handleBackToEpisodes}
          onStatsUpdate={handleStatsUpdate}
        />
      )}

      {currentView === 'impact_report' && currentEpisode && (
        <ImpactReport
          stats={stats}
          archetypeCount={archetypeCount}
          reportConfig={currentEpisode.reportConfig}
          onBack={handleBackToEpisodes}
        />
      )}
    </PhoneFrame>
  );
}

export default App;
