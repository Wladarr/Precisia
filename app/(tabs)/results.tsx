import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { jointStyles } from "../../theme/styles";

export default function CalculatorScreen() {
  const params = useLocalSearchParams<{
    vertical: string;
    horizontal: string;
  }>();

  const vertical = Number(params.vertical);
  const horizontal = Number(params.horizontal);
  return (
    <View style={jointStyles.mainBg}>
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          paddingBottom: 40,
        }}
      >
        <Text> </Text>
        <Text> </Text>
        <Text>Vertical: {vertical} MRAD</Text>
        <Text>Horizontal: {horizontal} MRAD</Text>
      </ScrollView>
    </View>
  );
}
