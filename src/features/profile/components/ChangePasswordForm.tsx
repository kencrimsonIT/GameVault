import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAppSelector } from "../../../store/hooks";
import { AuthApiError, authApi, getAuthErrorMessage } from "../../auth/api/authApi";
import { selectAuthUser } from "../../auth/slices/authSlice";
import { passwordSchema } from "../schemas/password.schema";
import type { PasswordFormValues } from "../schemas/password.schema";
import styles from "./ChangePasswordForm.module.scss";

export default function ChangePasswordForm() {
  const user = useAppSelector(selectAuthUser);
  const [saved, setSaved] = useState(false);
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  async function onSubmit(values: PasswordFormValues) {
    if (!user) {
      return;
    }

    setSaved(false);
    setFormError("");

    try {
      await authApi.login({
        email: user.email,
        password: values.currentPassword,
        rememberMe: false,
      });
    } catch (error) {
      if (error instanceof AuthApiError) {
        setError("currentPassword", { message: "Mật khẩu hiện tại không chính xác" });
      } else {
        setFormError(getAuthErrorMessage(error));
      }
      return;
    }

    try {
      await authApi.updatePasswordByEmail(user.email, values.newPassword);
      reset();
      setSaved(true);
    } catch (error) {
      setFormError(getAuthErrorMessage(error));
    }
  }

  const canChangePassword = user ? user.authProviders.includes("email") : false;

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h2 className={styles.title}>Bảo mật & Đổi mật khẩu</h2>
        <p className={styles.subtitle}>
          Cập nhật mật khẩu định kỳ để bảo vệ kho bản quyền của bạn.
        </p>
      </div>

      {!canChangePassword ? (
        <p className={styles.notice}>
          Tài khoản của bạn đăng nhập bằng mạng xã hội nên không có mật khẩu để đổi.
        </p>
      ) : (
        <form
          className={styles.form}
          onSubmit={handleSubmit(onSubmit)}
          onChange={() => setSaved(false)}
          noValidate
        >
          <div className={styles.field}>
            <label className={styles.label} htmlFor="currentPassword">
              Mật khẩu hiện tại
            </label>
            <input
              id="currentPassword"
              className={styles.input}
              type="password"
              autoComplete="current-password"
              aria-invalid={!!errors.currentPassword}
              {...register("currentPassword")}
            />
            {errors.currentPassword && (
              <p className={styles.error} role="alert">
                {errors.currentPassword.message}
              </p>
            )}
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="newPassword">
                Mật khẩu mới
              </label>
              <input
                id="newPassword"
                className={styles.input}
                type="password"
                autoComplete="new-password"
                aria-invalid={!!errors.newPassword}
                {...register("newPassword")}
              />
              {errors.newPassword && (
                <p className={styles.error} role="alert">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="confirmPassword">
                Xác nhận mật khẩu mới
              </label>
              <input
                id="confirmPassword"
                className={styles.input}
                type="password"
                autoComplete="new-password"
                aria-invalid={!!errors.confirmPassword}
                {...register("confirmPassword")}
              />
              {errors.confirmPassword && (
                <p className={styles.error} role="alert">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

          {formError && (
            <p className={styles.error} role="alert">
              {formError}
            </p>
          )}

          <div className={styles.actions}>
            <button className={styles.submit} type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Đang cập nhật..." : "Cập nhật mật khẩu"}
            </button>
            {saved && (
              <span className={styles.success} role="status">
                <Check size={16} aria-hidden="true" />
                Đã đổi mật khẩu thành công
              </span>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
