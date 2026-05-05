import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { calculatorStyles, jointStyles } from "../../theme/styles";
import { getRifles, Rifle } from "../../utils/database";

export default function PresetScreen() {
  const [rifles, setRifles] = useState<Rifle[]>([]);

  // завантаження даних
  const loadRifles = () => {
    const data = getRifles();
    setRifles(data);
  };

  useEffect(() => {
    loadRifles();
  }, []);

  return (
    <View style={jointStyles.mainBg}>
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          paddingBottom: 40,
        }}
      >
        {rifles.map((rifle) => (
          <View key={rifle.id} style={calculatorStyles.infoBlock}>
            <View style={calculatorStyles.wrapper}>
              <Text style={calculatorStyles.blockHeader}>{rifle.name}</Text>
            </View>
            <View style={calculatorStyles.divideLine}></View>
            <View
              style={[
                calculatorStyles.wrapper,
                { alignItems: "center", marginTop: 10 },
              ]}
            >
              <View style={calculatorStyles.stats}>
                <View style={calculatorStyles.params}>
                  <Text>Калібр:</Text>
                  <Text>.{rifle.cal} Winchester</Text>
                </View>
              </View>
              <View style={calculatorStyles.stats}>
                <View style={calculatorStyles.params}>
                  <Text>Довж. ствола:</Text>
                  <Text>{rifle.barrelLength} дюйм.</Text>
                </View>
              </View>
              <View style={calculatorStyles.stats}>
                <View style={calculatorStyles.params}>
                  <Text>Крок нарізів:</Text>
                  <Text>1:{rifle.cuttingStep} дюйм.</Text>
                </View>
              </View>
              <View style={calculatorStyles.stats}>
                <View style={calculatorStyles.params}>
                  <Text>Напрям нарізів:</Text>
                  <Text>{rifle.cuttingSide}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
