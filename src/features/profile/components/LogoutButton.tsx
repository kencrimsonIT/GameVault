import { LogOut } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../store/hooks";
import { logout } from "../../auth";
import styles from "./LogoutButton.module.scss";

export default function LogoutButton() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);
    try {
      await dispatch(logout()).unwrap();
    } finally {
      setIsLoggingOut(false);
      navigate("/auth", { replace: true });
    }
  }

  return (
    <button
      className={styles.button}
      type="button"
      onClick={handleLogout}
      disabled={isLoggingOut}
    >
      <LogOut size={20} aria-hidden="true" />
      {isLoggingOut ? "Đang đăng xuất..." : "Đăng xuất"}
    </button>
  );
}
