import { createContext, useContext, useState } from 'react';

// 1. Create the context
const CurrentUserContext = createContext(null);

// 2. Create the custom provider component
// This component will hold the state and provide it to its children.
// Ee component state ni hold chesi, daani children ki andistundi.
function CurrentUserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  const value = {
    currentUser,
    setCurrentUser,
  };

  return (
    <CurrentUserContext.Provider value={value}>
      {children}
    </CurrentUserContext.Provider>
  );
}

// 3. (Optional but recommended) Create a custom hook for consuming the context
// Idi context ni consume cheyadam sulabham chestundi.
function useCurrentUser() {
  const context = useContext(CurrentUserContext);
  if (context === null) {
    throw new Error('useCurrentUser must be used within a CurrentUserProvider');
  }
  return context;
}

// --- Example Components that use the custom hook ---

function LoginButton() {
  const { setCurrentUser } = useCurrentUser();
  return (
    <button onClick={() => setCurrentUser({ name: 'Mawa' })}>
      Log in as Mawa
    </button>
  );
}

function LogoutButton() {
    const { setCurrentUser } = useCurrentUser();
    return (
      <button onClick={() => setCurrentUser(null)}>
        Log out
      </button>
    );
  }

function WelcomeMessage() {
  const { currentUser } = useCurrentUser();
  return <p>Welcome, {currentUser.name}!</p>;
}

export default function CustomProviderPattern() {
  return (
    <>
      <h3>Misc: Custom Provider Pattern</h3>
      <p>This pattern encapsulates state logic within a custom provider component, making it reusable and clean.</p>
      {/* 4. Wrap the application (or a part of it) in the custom provider */}
      <CurrentUserProvider>
        <AuthDetails />
      </CurrentUserProvider>
    </>
  );
}

function AuthDetails() {
    const { currentUser } = useCurrentUser();
    if (currentUser) {
        return (
            <div>
                <WelcomeMessage />
                <LogoutButton />
            </div>
        );
    }
    return (
        <div>
            <p>You are not logged in.</p>
            <LoginButton />
        </div>
    );
}
