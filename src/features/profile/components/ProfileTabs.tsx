import { ChevronRight, ReceiptText, ShieldCheck, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PROFILE_TABS } from "../constants/profileTabs.ts";
import type { ProfileTabId } from "../constants/profileTabs.ts";
import styles from "./ProfileTabs.module.scss";

type Props = {
  active: ProfileTabId;
  onChange: (tab: ProfileTabId) => void;
};

const ICONS: Record<ProfileTabId, LucideIcon> = {
  info: User,
  library: ReceiptText,
  security: ShieldCheck,
};

export default function ProfileTabs({ active, onChange }: Props) {
  return (
    <nav className={styles.tabs} aria-label="Menu tài khoản">
      {PROFILE_TABS.map((tab) => {
        const Icon = ICONS[tab.id];
        const isActive = tab.id === active;

        return (
          <button
            key={tab.id}
            className={isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onChange(tab.id)}
          >
            <Icon size={20} aria-hidden="true" />
            <span className={styles.label}>{tab.label}</span>
            <ChevronRight className={styles.chevron} size={16} aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}
