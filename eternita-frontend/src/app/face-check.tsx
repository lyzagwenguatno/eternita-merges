import { useRouter } from "expo-router";
<<<<<<< HEAD
import { FacePreviewScreen } from "../screens/auth/FacePreviewScreen";
=======
import { FacePreviewScreen } from "../screens/FacePreviewScreen";
>>>>>>> d539e47b0ac76c8fccc9da4c1c063f19fda34247

export default function FacePreviewRoute() {
  const router = useRouter();

  return (
    <FacePreviewScreen
      onContinueOwner={() => router.replace("/owner")}
      onContinueAsker={() => router.replace("/asker")}
      onBack={() => router.canGoBack() ? router.back() : router.replace("/")}
    />
  );
}
