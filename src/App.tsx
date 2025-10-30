import React, { useEffect, useState } from 'react';
import './App.css';
import MapView from './components/MapView';
import ControlPanel from './components/ControlPanel';
import { RoutePoint } from './types/types';
import routeData from './data/dummy-route.json';

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentPosition, setCurrentPosition] = useState<RoutePoint>(routeData[0]);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => {
          if (prevIndex < routeData.length - 1) {
            setCurrentPosition(routeData[prevIndex + 1]);
            return prevIndex + 1;
          } else {
            setIsPlaying(false);
            return prevIndex;
          }
        });
      }, 1000 / speed); // Update based on speed
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isPlaying, speed]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleStop = () => {
    setIsPlaying(false);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
    setCurrentPosition(routeData[0]);
    setSpeed(1);
  };

  const handleSpeedChange = (newSpeed: number) => {
    setSpeed(newSpeed);
  };

  return (
    <div className="App">
      <h1>Vehicle Tracker</h1>
      <MapView
        currentPosition={currentPosition}
        routePoints={routeData}
      />
      <ControlPanel
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        onStop={handleStop}
        onReset={handleReset}
        onSpeedChange={handleSpeedChange}
        currentPosition={currentPosition}
        speed={speed}
      />
    </div>
  );
}

export default App;
