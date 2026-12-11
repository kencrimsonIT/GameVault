export const PROFILE_TABS = [
  { id: "info", label: "Thông tin cá nhân" },
  { id: "library", label: "Đơn hàng & Thư viện Key" },
  { id: "security", label: "Bảo mật & Đổi mật khẩu" },
] as const;

export type ProfileTabId = (typeof PROFILE_TABS)[number]["id"];

export function isProfileTab(value: string | null): value is ProfileTabId {
  return PROFILE_TABS.some((tab) => tab.id === value);
}
