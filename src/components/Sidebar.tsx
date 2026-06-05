import { PartId, PartMeta } from "../domain/leave";

type SidebarProps = {
  parts: PartMeta[];
  activeId: PartId;
  onSelect: (id: PartId) => void;
};

/** 7개 파트 네비게이션 사이드바. */
function Sidebar({ parts, activeId, onSelect }: SidebarProps) {
  return (
    <nav className="sidebar">
      <div className="sidebarHeader">
        <p className="eyebrow">HR SIMPLE CALCULATOR</p>
        <h1>연차 계산기</h1>
      </div>

      <ul className="sidebarList">
        {parts.map((part) => (
          <li key={part.id}>
            <button
              type="button"
              className={`sidebarItem${part.id === activeId ? " active" : ""}`}
              onClick={() => onSelect(part.id)}
            >
              <span className="sidebarOrder">{part.order}</span>
              <span className="sidebarTitle">{part.title}</span>
              <span className="sidebarDesc">{part.description}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
