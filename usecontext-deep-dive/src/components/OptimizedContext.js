import { createContext, useContext, useState, useMemo, useCallback } from 'react';

const AuthContext = createContext(null);

// A child component that will re-render whenever the context value changes.
function AuthButton() {
  const auth = useContext(AuthContext);
  console.log('AuthButton is re-rendering'); // We use this to see when it re-renders
  return <button onClick={auth.login}>Login</button>;
}

export default function OptimizedContext() {
  const [currentUser, setCurrentUser] = useState(null);
  const [unrelatedState, setUnrelatedState] = useState(0);

  // 🚩 Problematic: On every render of OptimizedContext, a new object and a new
  // function are created. This means the context value is always "new",
  // causing AuthButton to re-render even when only unrelatedState changes.
  /*
  const login = (response) => {
    setCurrentUser(response.user);
  };
  const contextValue = { currentUser, login };
  */

  // ✅ Solution: Wrap the function in `useCallback` and the object in `useMemo`.
  // Now, the context value only changes when `currentUser` changes.
  const login = useCallback(() => {
    console.log('Logging in...');
    setCurrentUser({ name: 'Mawa' });
  }, []); // `useCallback` ensures this function reference is stable

  const contextValue = useMemo(() => ({
    currentUser,
    login
  }), [currentUser, login]); // `useMemo` ensures this object reference is stable

  return (
    <>
      <h2>Usage 5: Optimizing Re-renders with useMemo & useCallback</h2>
      <p>Open the console. Click the "Increment Unrelated State" button.</p>
      <p>Notice that "AuthButton is re-rendering" is NOT logged, because we optimized the context value.</p>
      <p>(If you use the problematic code instead, it would re-render every time).</p>

      <AuthContext.Provider value={contextValue}>
        <AuthButton />
      </AuthContext.Provider>

      <hr/>
      <p>Unrelated State: {unrelatedState}</p>
      <button onClick={() => setUnrelatedState(n => n + 1)}>
        Increment Unrelated State
      </button>
    </>
  );
}
