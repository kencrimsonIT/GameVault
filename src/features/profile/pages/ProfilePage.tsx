import { selectCartCount, selectCartTotal } from "../../cart";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import ProfileForm from "../components/ProfileForm";
import ProfileHeader from "../components/ProfileHeader";
import ProfileStats from "../components/ProfileActivity";
import type { ProfileFormValues } from "../schemas/profile.schema";
import { selectProfile, updateProfile } from "../slices/profileSlice";
import styles from "./ProfilePage.module.scss";

export default function ProfilePage() {
  const dispatch = useAppDispatch();
  const profile = useAppSelector(selectProfile);
  const cartCount = useAppSelector(selectCartCount);
  const cartTotal = useAppSelector(selectCartTotal);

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
        <ProfileForm defaultValues={formValues} onSave={handleSave} />
        <ProfileStats cartCount={cartCount} cartTotal={cartTotal} />
      </div>
    </section>
  );
}
