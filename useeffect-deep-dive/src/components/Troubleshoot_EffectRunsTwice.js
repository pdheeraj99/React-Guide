import { useEffect } from 'react';

export default function Troubleshoot_EffectRunsTwice() {

  useEffect(() => {
    // In Development with StrictMode, React runs this setup and cleanup cycle twice on mount.
    // Ee setup mariyu cleanup cycle, Development lo StrictMode valla, mount ayinappudu rendu sarlu run avutundi.
    // This helps you find bugs where your cleanup logic doesn't fully "undo" the setup.
    console.log('✅ Effect setup: This runs.');

    return () => {
      console.log('🧹 Effect cleanup: This also runs.');
    };
  }, []); // Empty dependency array

  return (
    <>
      <h2>Troubleshooting 1: Effect Runs Twice on Mount</h2>
      <p>Open the console. In development (`StrictMode`), you will see the setup and cleanup logs appear twice when this component first mounts.</p>
      <p>This is expected behavior to help you write more resilient Effects.</p>
    </>
  );
}
