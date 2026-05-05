import { Href, useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { jointStyles, menuStyles } from "../../theme/styles";

type MenuItem = {
  id: string;
  title: string;
  route: Href;
};

const mainMenuItems: MenuItem[] = [
  { id: "1", title: "Балістичний калькулятор", route: "/calculator" },
  { id: "2", title: "Пресети гвинтівок", route: "/presets" },
  { id: "3", title: "Налаштування", route: "/settings" },
  // { id: "4", title: "Вихід", route: "/exit" },
];

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={menuStyles.menuBg}>
      <Text style={menuStyles.logo}>Precisia</Text>
      <Text style={menuStyles.quote}>
        &quot;Бам-бам, і Україна продовжує залишатися Незалежною.&quot;- Олексій
        Чубашев
      </Text>
      <View>
        <FlatList
          style={menuStyles.list}
          data={mainMenuItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => router.push(item.route)}
              style={jointStyles.btn}
            >
              <Text>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
}
