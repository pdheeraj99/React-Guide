import { useState, useEffect } from 'react';

const useIsClient = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This effect runs only on the client, after the initial server render.
    // Ee effect kevalam client lo, initial server render taruvata matrame run avutundi.
    setIsClient(true);
  }, []);

  return isClient;
}

export default function ClientOnlyContent() {
  const isClient = useIsClient();

  return (
    <>
      <h2>Usage 7: Displaying Different Content on Server and Client</h2>
      <p>This pattern is useful for Server-Side Rendering (SSR).</p>
      {isClient ? (
        <div>
          <h3>This is Client-Only Content</h3>
          <p>This part of the component is only rendered on the client, after hydration. It might rely on browser APIs like `localStorage`.</p>
        </div>
      ) : (
        <div>
          <h3>This is Initial/Server Content</h3>
          <p>This is the content that is rendered on the server and for the initial render on the client.</p>
        </div>
      )}
    </>
  );
}
