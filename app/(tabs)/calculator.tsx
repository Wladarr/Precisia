import { useState } from "react";
import {
  Image,
  Modal,
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { calculatorStyles, jointStyles } from "../../theme/styles";

export default function CalculatorScreen() {
  // rifle modals calls
  const [barLenModal, setBarLenVisible] = useState(false);
  const [cutStepModal, setCutStepVisible] = useState(false);

  //cartridge modals calls
  const [dragModal, setDragVisible] = useState(false);

  // getting all params
  const [rifleParams, setRifleParams] = useState({
    //rifle
    barrelLength: "21",
    cuttingStep: "10",

    //cartridge
    drag: "G7",
    koeff: "",
    startSpeed: "820",
    mass: "175",
  });

  return (
    <View style={jointStyles.mainBg}>
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          paddingBottom: 40,
        }}
      >
        <View style={calculatorStyles.infoBlock}>
          <Image
            source={require("../../assets/rifle.png")}
            style={calculatorStyles.image}
            resizeMode="contain"
          />
          <View style={calculatorStyles.wrapper}>
            <Text style={calculatorStyles.blockHeader}>
              Налаштування гвинтівки
            </Text>
          </View>
          <View style={calculatorStyles.divideLine}></View>
          <View
            style={[
              calculatorStyles.wrapper,
              { alignItems: "center" },
              { marginTop: 10 },
            ]}
          >
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Калібр:</Text>
                <Text>.308 Winchester</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setBarLenVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Довж. ствола:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{rifleParams.barrelLength} дюйм.</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setCutStepVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Крок нарізів:</Text>
                <Text>1:{rifleParams.cuttingStep} дюйм.</Text>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Напрям нарізів:</Text>
                <Text>Правий</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
          </View>
        </View>
        <View style={calculatorStyles.infoBlock}>
          <Image
            source={require("../../assets/sights.png")}
            style={calculatorStyles.image}
            resizeMode="contain"
          />
          <View style={calculatorStyles.wrapper}>
            <Text style={calculatorStyles.blockHeader}>
              Налаштування прицілу
            </Text>
          </View>
          <View style={calculatorStyles.divideLine}></View>
          <View
            style={[
              calculatorStyles.wrapper,
              { alignItems: "center" },
              { marginTop: 10 },
            ]}
          >
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Висота оптичного прицілу</Text>
                <Text>6.9 см</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Бічний винос прицілу</Text>
                <Text>0 см</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Кратність прицілу</Text>
                <Text>5 - 25</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Фокальна площина</Text>
                <Text>1</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Вертикальний клік</Text>
                <Text>0.1</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Горизонтальний клік</Text>
                <Text>0.1</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Вертикальний клік</Text>
                <Text>MIL (MRAD)</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
          </View>
        </View>
        <View style={calculatorStyles.infoBlock}>
          <Image
            source={require("../../assets/bullet.png")}
            style={calculatorStyles.image}
            resizeMode="contain"
          />
          <View style={calculatorStyles.wrapper}>
            <Text style={calculatorStyles.blockHeader}>Налаштування набою</Text>
          </View>
          <View style={calculatorStyles.divideLine}></View>
          <View
            style={[
              calculatorStyles.wrapper,
              { alignItems: "center" },
              { marginTop: 10 },
            ]}
          >
            <TouchableOpacity
              onPress={() => setDragVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Драг-функція:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{rifleParams.drag}</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Калібр:</Text>
                <Text>.308 Winchester</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <Text>Старт. швидкість, м/с: </Text>
            </View>
            <View style={calculatorStyles.stats}>
              <Text>Балістичний коеф. {rifleParams.drag}</Text>
            </View>
            <View style={calculatorStyles.stats}>
              <View style={calculatorStyles.params}>
                <Text>Довжина кулі, мм:</Text>
                <Text>31.496</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={calculatorStyles.stats}>
              <Text>Маса, гр</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* modal section */}
      <Modal //barrel length
        visible={barLenModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setBarLenVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Довжина ствола:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={rifleParams.barrelLength}
              onChangeText={(text) =>
                setRifleParams((prev) => ({ ...prev, barrelLength: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setBarLenVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //cutting step
        visible={cutStepModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setCutStepVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Крок нарізів:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={rifleParams.cuttingStep}
              onChangeText={(text) =>
                setRifleParams((prev) => ({ ...prev, cuttingStep: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setCutStepVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //drag function
        visible={dragModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDragVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Драг-функція:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <View
              style={{
                width: "95%",
                flexDirection: "row",
                justifyContent: "space-around",
                marginTop: 10,
                marginBottom: 10,
                paddingBottom: 5,
                borderBottomWidth: 1,
                borderColor: "#424d42",
              }}
            >
              <Text>G1</Text>
              <Switch
                value={rifleParams.drag === "G7"}
                onValueChange={(value) =>
                  setRifleParams((prev) => ({
                    ...prev,
                    drag: value ? "G7" : "G1",
                  }))
                }
                trackColor={{ false: "#4c5f49", true: "#8c926d" }}
                thumbColor={rifleParams.drag === "G1" ? "#7f6553" : "#d29f4e"}
                style={{
                  height: 30,
                }}
              />
              <Text>G7</Text>
            </View>
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setDragVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
