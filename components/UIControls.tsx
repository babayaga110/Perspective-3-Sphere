import React from 'react';
import { CameraPosition } from '../types';

interface UIControlsProps {
  currentViewLabel: string;
  onNext: () => void;
  onPrev: () => void;
  uncertaintyLevel: number;
}

const UIControls: React.FC<UIControlsProps> = ({ currentViewLabel, onNext, onPrev, uncertaintyLevel }) => {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-50 pointer-events-auto">
      
      {/* Uncertainty Indicator */}
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-400 mb-2">
        <span>Perspective Uncertainty</span>
        <div className="w-32 h-1 bg-gray-800 rounded-full overflow-hidden">
            <div 
                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${uncertaintyLevel * 100}%` }}
            />
        </div>
      </div>

      <div className="flex items-center gap-6 bg-black/60 backdrop-blur-md px-8 py-4 rounded-full border border-white/10 shadow-2xl">
        <button 
          onClick={onPrev}
          className="text-white hover:text-cyan-400 transition-colors p-2"
          aria-label="Previous Perspective"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <div className="flex flex-col items-center w-40">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Current View</span>
            <span className="text-lg font-bold text-white tracking-wider">{currentViewLabel}</span>
        </div>

        <button 
          onClick={onNext}
          className="text-white hover:text-cyan-400 transition-colors p-2"
          aria-label="Next Perspective"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      <p className="text-gray-500 text-xs mt-2 text-center max-w-md">
        Explore the 3-sphere intersection from multiple angles. <br/>
        Click reference rings to jump. Use buttons to rotate.
      </p>
    </div>
  );
};

export default UIControls;
