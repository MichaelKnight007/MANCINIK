import MainLayout from "./layouts/MainLayout/MainLayout";

import { MapProvider } from "./context/MapContext";

function App() {
  return (
    <MapProvider>
      <MainLayout />
    </MapProvider>
  );
}

export default App;