import { useState, useEffect } from 'react';

async function fetchPost(postId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch post:", error);
        return { title: 'Failed to load', body: 'Please check the console.' };
    }
}


export default function FetchOnClick() {
  const [postId, setPostId] = useState(null);
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // This Effect is for SYNCHRONIZING with the `postId` state.
  // Ee Effect, `postId` ane state tho synchronize avvadaniki matrame.
  useEffect(() => {
    // Don't fetch if there's no postId to fetch.
    if (postId === null) {
      return;
    }

    let ignore = false;
    setIsLoading(true);
    setPost(null);

    fetchPost(postId).then(result => {
      if (!ignore) {
        setPost(result);
        setIsLoading(false);
      }
    });

    return () => {
      ignore = true;
    };
  }, [postId]); // It only re-runs when `postId` changes.

  function getNextPost() {
    // The button click is an EVENT. It just changes the state.
    // Button click anedi oka EVENT. Adi కేవలం state ni maarustundi.
    // The Effect then REACTS to that state change.
    setPostId(id => (id === null ? 1 : id + 1));
  }

  return (
    <>
      <h3>Misc: Fetching Data on a Click Event</h3>
      <p>This shows the correct pattern to fetch data based on a user event. The event handler sets state, and the `useEffect` hook reacts to that state change.</p>
      <button onClick={getNextPost} disabled={isLoading}>
        {isLoading ? 'Loading...' : 'Fetch Next Post'}
      </button>
      {post && (
        <div style={{ border: '1px solid grey', padding: '10px', margin: '10px 0' }}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
        </div>
      )}
    </>
  );
}
