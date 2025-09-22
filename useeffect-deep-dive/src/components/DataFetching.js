import { useState, useEffect } from 'react';
import { fetchBio } from '../utils/api.js';

export default function DataFetching() {
  const [person, setPerson] = useState('Alice');
  const [bio, setBio] = useState(null);

  useEffect(() => {
    // This ignore flag is crucial to prevent race conditions.
    // Ee 'ignore' flag race conditions ni arikattadaniki chala mukhyaమైనది.
    let ignore = false;

    console.log(`Effect setup: Fetching bio for ${person}`);
    setBio(null); // Reset bio on person change
    fetchBio(person).then(result => {
      if (!ignore) {
        console.log(`Fetched bio for ${person}`);
        setBio(result);
      } else {
        console.log(`Ignored fetched bio for ${person}`);
      }
    });

    // The cleanup function sets the ignore flag to true.
    return () => {
      console.log(`Effect cleanup: Ignoring upcoming fetch for ${person}`);
      ignore = true;
    }
  }, [person]); // Dependency: re-fetches when person changes

  return (
    <>
      <h2>Usage 3: Fetching Data</h2>
      <p>Select a person to fetch their bio. Notice the "Bob" has a 2-second delay. If you switch away from Bob before the fetch completes, the component will ignore the outdated response.</p>
      <select value={person} onChange={e => {
        setPerson(e.target.value);
      }}>
        <option value="Alice">Alice</option>
        <option value="Bob">Bob</option>
        <option value="Taylor">Taylor</option>
      </select>
      <hr />
      <p><i>{bio ?? 'Loading...'}</i></p>
    </>
  );
}
