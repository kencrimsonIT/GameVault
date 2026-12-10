export type PlatformInfo = {
  label: string;
  note: string;
  actionLabel: string;
  actionHref: string;
  actionIcon: "help" | "download";
};

const STEAM: PlatformInfo = {
  label: "Steam",
  note: "Mã chính hãng được cấp phát từ Valve Distribution Network",
  actionLabel: "Hướng dẫn kích hoạt Steam",
  actionHref: "https://store.steampowered.com/account/registerkey",
  actionIcon: "help",
};

const EPIC: PlatformInfo = {
  label: "Epic Games",
  note: "Mã bản quyền Epic Games Store xác thực tự động",
  actionLabel: "Mở Epic Games Launcher",
  actionHref: "com.epicgames.launcher://",
  actionIcon: "download",
};

const DEFAULT: PlatformInfo = {
  label: "Key",
  note: "Mã bản quyền chính hãng được xác thực tự động",
  actionLabel: "Hướng dẫn kích hoạt",
  actionHref: "#",
  actionIcon: "help",
};

export function getPlatformInfo(platform?: string): PlatformInfo {
  const value = (platform ?? "").toLowerCase();
  if (value.includes("steam")) {
    return STEAM;
  }
  if (value.includes("epic")) {
    return EPIC;
  }
  return DEFAULT;
}
