import { useRouter } from "expo-router";
<<<<<<< HEAD
import { SignInScreen } from "../screens/auth/SignInScreen";
import { getFirebaseAuth } from "../lib/firebase/firebase";
=======
import { SignInScreen } from "../screens/SignInScreen";
import { getFirebaseAuth } from "../features/account/firebase";
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { getCurrentProfile, isProfileNotRegistered } from "../features/account/api";

export default function SignInRoute() {
  const router = useRouter();
  return (
    <SignInScreen
      onPasswordReset={(email) => sendPasswordResetEmail(getFirebaseAuth(), email)}
      onSignIn={async (email, password) => {
        const credential = await signInWithEmailAndPassword(
          getFirebaseAuth(),
          email,
          password,
        );
        await credential.user.reload();
        if (!credential.user.emailVerified) {
          if (router.canGoBack()) router.dismissAll();
          router.replace("/verify-email");
          return;
        }
        let profile;
        try {
          profile = await getCurrentProfile(await credential.user.getIdToken(true));
        } catch (error) {
          if (isProfileNotRegistered(error)) {
            router.replace("/register?role=recipient");
            return;
          }
          throw error;
        }
        if (router.canGoBack()) router.dismissAll();
        router.replace(profile.role === "owner" ? "/owner" : "/asker");
      }}
      onRegister={() => router.push("/register")}
      onJoinInvite={() => router.push("/register?role=recipient")}
    />
  );
}
