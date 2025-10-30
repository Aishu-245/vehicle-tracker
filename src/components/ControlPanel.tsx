import React from 'react';
import { RoutePoint } from '../types/types';

interface ControlPanelProps {
    isPlaying: boolean;
    onPlayPause: () => void;
    onStop: () => void;
    onSpeedChange: (speed: number) => void;
    onReset: () => void;
    currentPosition: RoutePoint;
    speed: number;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    isPlaying,
    onPlayPause,
    onStop,
    onSpeedChange,
    onReset,
    currentPosition,
    speed,
}) => {
    return (
        <div className="control-panel">
            <div className="control-buttons">
                <button onClick={onPlayPause} className={isPlaying ? 'pause' : 'play'}>
                    {isPlaying ? '⏸ Pause' : '▶ Play'}
                </button>
                <button onClick={onStop} className="stop">
                    ⏹ Stop
                </button>
                <button onClick={onReset} className="reset">
                    🔄 Reset
                </button>
            </div>
            <div className="speed-control">
                <label>Speed: {speed}x</label>
                <div className="speed-buttons">
                    <button 
                        onClick={() => onSpeedChange(Math.max(0.5, speed - 0.5))}
                        disabled={speed <= 0.5}
                    >
                        🐢 Slower
                    </button>
                    <button 
                        onClick={() => onSpeedChange(1)}
                        className={speed === 1 ? 'active' : ''}
                    >
                        Normal
                    </button>
                    <button 
                        onClick={() => onSpeedChange(Math.min(4, speed + 0.5))}
                        disabled={speed >= 4}
                    >
                        🐰 Faster
                    </button>
                </div>
            </div>
            <div className="metadata">
                <p>Current Position: {currentPosition.latitude.toFixed(6)}, {currentPosition.longitude.toFixed(6)}</p>
                <p>Timestamp: {new Date(currentPosition.timestamp).toLocaleString()}</p>
            </div>
        </div>
    );
};

export default ControlPanel;