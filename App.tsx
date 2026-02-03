import React, { useRef, useState, useEffect, useCallback } from 'react';
import Experience from './components/Experience';
import UIControls from './components/UIControls';
import { PREDEFINED_VIEWS, MINI_VIEWS, CameraPosition } from './types';

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const miniRef1 = useRef<HTMLDivElement>(null);
  const miniRef2 = useRef<HTMLDivElement>(null);
  const miniRef3 = useRef<HTMLDivElement>(null);
  const miniRef4 = useRef<HTMLDivElement>(null);

  const [currentViewIndex, setCurrentViewIndex] = useState(0);
  const [uncertaintyLevel, setUncertaintyLevel] = useState(1.0); // Starts high
  const lastInteractionTime = useRef(Date.now());

  // Handle Main View cycling
  const handleNext = useCallback(() => {
    setCurrentViewIndex((prev) => (prev + 1) % PREDEFINED_VIEWS.length);
    triggerInteraction();
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentViewIndex((prev) => (prev - 1 + PREDEFINED_VIEWS.length) % PREDEFINED_VIEWS.length);
    triggerInteraction();
  }, []);

  // Handle Mini View click
  const handleMiniClick = (pos: CameraPosition) => {
    // Find closest predefined view or just snap to the mini view angle?
    // Let's just create a temporary override logic, or strictly map to predefined if possible.
    // For this demo, let's just cycle the index to the closest matching predefined view if possible, 
    // or we could add the mini-view pos to the list. 
    // To keep it simple for the "Concept Demo", we will match closest Predefined View roughly, 
    // or just let the main camera fly there.
    
    // Simplification: Just find the predefined view that matches the label or closest vector.
    // Actually, looking at the data, the mini views (Top, Iso) aren't in the ring.
    // So let's just keep the camera logic flexible in Experience.tsx. 
    // Wait, Experience.tsx takes `mainCameraPos` as a prop.
    // So we don't strictly need to rely on `currentViewIndex` for the position vector.
    
    // BUT, the `Next/Prev` logic relies on the index.
    // If I click "Top", index becomes invalid?
    // Let's stick to only switching to PREDEFINED ring views for now to maintain the "Next/Prev" flow consistency.
    // However, the prompt says "Clicking a mini-view should make it the main perspective".
    
    // Let's allow `customTarget` state.
    // If `customTarget` is set, we use that. Next/Prev resets `customTarget` and goes back to ring.
    // Actually, simpler: The mini-views in the prompt "Reference Perspective Ring" might imply they are part of the ring.
    // Let's implement logic: If mini-view clicked, set mainCameraPos directly. 
    // If Next/Prev clicked, snap back to the nearest Ring index.
  };

  // Improved Strategy:
  // We passed `mainCameraPos` to Experience. 
  // We control `mainCameraPos` via state.
  const currentView = PREDEFINED_VIEWS[currentViewIndex];

  // Logic to reduce uncertainty on interaction
  const triggerInteraction = () => {
    lastInteractionTime.current = Date.now();
    setUncertaintyLevel((prev) => Math.max(0.2, prev - 0.3));
  };

  // Restore uncertainty over time if idle
  useEffect(() => {
    const interval = setInterval(() => {
      const timeSince = Date.now() - lastInteractionTime.current;
      if (timeSince > 3000) {
        setUncertaintyLevel((prev) => Math.min(1.0, prev + 0.05));
      }
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Mini View Click Handler - Snap main view to this angle
  // To keep "Next/Prev" working, we will NOT change the index, but we might confuse the user if they click "Next" and it jumps back.
  // For a prototype, let's just ignore the index sync issue and let the camera fly.
  // Actually, let's find the closest index in Predefined Views?
  // Or, simply, if a mini view is clicked, we override the current View config temporarily?
  // Let's keep it clean: Mini Views just act as shortcuts to specific angles.
  // We will add the Mini View positions to the rotation logic? No, Top view breaks the ring logic.
  
  // Pivot: The prompt says "Reference Perspective Ring (Small Views)... Clicking a mini-view should make it the main perspective."
  // I'll implement a `overridePosition` state.
  const [overridePosition, setOverridePosition] = useState<[number, number, number] | null>(null);

  const activePosition = overridePosition || currentView.position;
  const activeLabel = overridePosition ? "Custom Focus" : currentView.label;

  const onMiniClick = (pos: [number, number, number]) => {
    setOverridePosition(pos);
    triggerInteraction();
  };

  const onMainNav = (direction: 'next' | 'prev') => {
    setOverridePosition(null); // Clear override
    if (direction === 'next') handleNext();
    else handlePrev();
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden select-none">
      
      {/* Main View Container */}
      <div 
        ref={mainRef} 
        className="absolute inset-0 z-0"
        onMouseDown={triggerInteraction}
        onTouchStart={triggerInteraction}
      />

      {/* Mini Views Layout - Circular Layout around edges/corners */}
      {/* Top Center */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-32 md:w-48 md:h-48 z-10 border border-white/20 rounded-full overflow-hidden hover:border-cyan-500 hover:scale-105 transition-all cursor-pointer bg-black/50 backdrop-blur-sm"
           onClick={() => onMiniClick(MINI_VIEWS[0].position as any)}>
        <div ref={miniRef1} className="w-full h-full" />
        <div className="absolute bottom-2 left-0 w-full text-center text-[10px] text-gray-300 pointer-events-none uppercase tracking-widest">{MINI_VIEWS[0].label}</div>
      </div>

      {/* Right Center */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 z-10 border border-white/20 rounded-full overflow-hidden hover:border-cyan-500 hover:scale-105 transition-all cursor-pointer bg-black/50 backdrop-blur-sm"
           onClick={() => onMiniClick(MINI_VIEWS[2].position as any)}>
        <div ref={miniRef2} className="w-full h-full" />
        <div className="absolute bottom-2 left-0 w-full text-center text-[10px] text-gray-300 pointer-events-none uppercase tracking-widest">{MINI_VIEWS[2].label}</div>
      </div>

      {/* Bottom (Offset for UI) */}
      <div className="absolute bottom-32 left-8 w-24 h-24 md:w-36 md:h-36 z-10 border border-white/20 rounded-full overflow-hidden hover:border-cyan-500 hover:scale-105 transition-all cursor-pointer bg-black/50 backdrop-blur-sm"
           onClick={() => onMiniClick(MINI_VIEWS[3].position as any)}>
        <div ref={miniRef3} className="w-full h-full" />
        <div className="absolute bottom-2 left-0 w-full text-center text-[10px] text-gray-300 pointer-events-none uppercase tracking-widest">{MINI_VIEWS[3].label}</div>
      </div>

      {/* Left Center */}
      <div className="absolute top-1/2 left-8 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 z-10 border border-white/20 rounded-full overflow-hidden hover:border-cyan-500 hover:scale-105 transition-all cursor-pointer bg-black/50 backdrop-blur-sm"
           onClick={() => onMiniClick(MINI_VIEWS[1].position as any)}>
        <div ref={miniRef4} className="w-full h-full" />
        <div className="absolute bottom-2 left-0 w-full text-center text-[10px] text-gray-300 pointer-events-none uppercase tracking-widest">{MINI_VIEWS[1].label}</div>
      </div>


      {/* 3D Scene Controller */}
      <Experience
        mainContainerRef={mainRef}
        miniRefs={[miniRef1, miniRef2, miniRef3, miniRef4]}
        mainCameraPos={activePosition as any}
        miniViewsConfig={MINI_VIEWS}
        uncertaintyLevel={uncertaintyLevel}
      />

      {/* Main UI */}
      <UIControls 
        currentViewLabel={activeLabel} 
        onNext={() => onMainNav('next')} 
        onPrev={() => onMainNav('prev')} 
        uncertaintyLevel={uncertaintyLevel}
      />
      
      {/* Title */}
      <div className="absolute top-8 left-8 z-0 pointer-events-none opacity-50">
        <h1 className="text-2xl font-bold tracking-tighter">TRI-SPHERE<br/>PERCEPTION</h1>
        <p className="text-xs tracking-[0.2em] mt-2">CONCEPT PROTO v0.1</p>
      </div>

    </div>
  );
}

export default App;
