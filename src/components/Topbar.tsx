import { Bell, ChevronDown, Menu } from "lucide-react";
import { useState } from "react";
import { navigationItems } from "../utils/navigation";

interface TopbarProps {
  currentRoute: string;
  onMenuClick: () => void;
}

export function Topbar({ currentRoute, onMenuClick }: TopbarProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const now = new Date();
  const seasonStartYear = now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1;
  const campusSeason = `${seasonStartYear}–${String(seasonStartYear + 1).slice(-2)}`;
  const pageLabel = currentRoute === "profile"
    ? "My profile"
    : navigationItems.find((item) => item.id === currentRoute)?.label ?? "Overview";

  return (
    <header className="topbar">
      <button className="icon-button menu-button" onClick={onMenuClick} aria-label="Open navigation">
        <Menu size={21} />
      </button>
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{pageLabel}</strong></div>
      <div className="topbar-actions">
        <span className="semester-pill"><span /> Campus season {campusSeason}</span>
        <div className="notification-wrap">
          <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotificationsOpen((open) => !open)}>
            <Bell size={18} /><i />
          </button>
          {notificationsOpen && (
            <div className="notification-popover">
              <strong>You’re all caught up</strong>
              <p>New learning reminders will show here.</p>
            </div>
          )}
        </div>
        <button className="topbar-user" aria-label="Open profile" onClick={() => { window.location.hash = "#/profile"; }}>
          <span className="avatar">AS</span>
          <span className="topbar-user-name">Aarav Shah</span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}
