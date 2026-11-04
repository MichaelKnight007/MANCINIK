import ProjectRibbon from "../../components/ProjectRibbon";
import Header from "../../components/Header";
import LeftPanel from "../../components/LeftPanel";

import MapCanvas from "../../components/map/mapCanvas";

import "./MainLayout.css";

export default function MainLayout() {
  return (
    <div className="app">

      <ProjectRibbon />

      <Header />

      <main className="workspace">

        <LeftPanel />

        <section className="map-area">
          <MapCanvas />
        </section>

        <aside className="right-panel">
          Sağ Panel
        </aside>

      </main>

      <footer className="status-bar">
        Hazır
      </footer>

    </div>
  );
}