export function createConnection(serverUrl, roomId) {
  // A real implementation would actually connect to the server
  // Ee function nijamga server ki connect avutundi ani anukondi.
  let connected = true;
  return {
    connect() {
      console.log('✅ Connecting to "' + roomId + '" room at ' + serverUrl + '...');
      if (!connected) {
        console.log('Re-connected.');
        connected = true;
      }
    },
    disconnect() {
      console.log('❌ Disconnected from "' + roomId + '" room at ' + serverUrl);
      connected = false;
    }
  };
}
