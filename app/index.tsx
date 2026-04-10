import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";
import { jointStyles, loadingStyles } from "../theme/styles";
export default function LoadingScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/mainMenu");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={jointStyles.mainBg}>
      <Text style={loadingStyles.logo}>Precisia</Text>
      <Text style={loadingStyles.quote}>
        &quot;Бам-бам, і Україна продовжує залишатися Незалежною.&quot;- Олексій
        Чубашев
      </Text>
    </View>
  );
}
