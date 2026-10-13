import "./ProjectRibbon.css";

export default function ProjectRibbon() {
  return (
    <header className="project-ribbon">
      <div className="project-info">
        <strong>MANCINIK</strong>
        <span> | Proje: Yeni Proje</span>
        <span className="pin">★ Sabitle</span>
      </div>

      <div className="project-status">
        Durum:
        <span className="status"> Taslak</span>
      </div>
    </header>
  );
}