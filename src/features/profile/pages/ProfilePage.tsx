import { useSearchParams } from "react-router-dom";
import { selectCartCount, selectCartTotal } from "../../cart";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import ChangePasswordForm from "../components/ChangePasswordForm";
import LogoutButton from "../components/LogoutButton";
import ProfileActivity from "../components/ProfileActivity";
import ProfileForm from "../components/ProfileForm";
import ProfileHeader from "../components/ProfileHeader";
import ProfileLibrary from "../components/ProfileLibrary";
import ProfileTabs from "../components/ProfileTabs";
import { isProfileTab } from "../constants/profileTabs.ts";
import type { ProfileTabId } from "../constants/profileTabs.ts";
import type { ProfileFormValues } from "../schemas/profile.schema";
import { selectProfile, updateProfile } from "../slices/profileSlice";
import styles from "./ProfilePage.module.scss";

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector(selectProfile);
  const cartCount = useAppSelector(selectCartCount);
  const cartTotal = useAppSelector(selectCartTotal);
  const [searchParams, setSearchParams] = useSearchParams();

  const tabParam = searchParams.get("tab");
  const activeTab: ProfileTabId = isProfileTab(tabParam) ? tabParam : "info";

  const formValues: ProfileFormValues = {
    displayName: profile.displayName,
    email: profile.email,
    phone: profile.phone,
    birthday: profile.birthday,
    bio: profile.bio,
  };

  function handleSave(values: ProfileFormValues) {
    dispatch(updateProfile(values));
  }

  return (
    <section className={styles.page}>
      <ProfileHeader
        displayName={profile.displayName}
        email={profile.email}
        joinedAt={profile.joinedAt}
      />

      <div className={styles.layout}>
        <div className={styles.sidebar}>
          <ProfileTabs active={activeTab} onChange={(tab) => setSearchParams({ tab })} />
          <ProfileActivity cartCount={cartCount} cartTotal={cartTotal} />
          <LogoutButton />
        </div>

        <div className={styles.content}>
          {activeTab === "info" && <ProfileForm defaultValues={formValues} onSave={handleSave} />}
          {activeTab === "library" && <ProfileLibrary />}
          {activeTab === "security" && <ChangePasswordForm />}
        </div>
      </div>
    </section>
  );
}
