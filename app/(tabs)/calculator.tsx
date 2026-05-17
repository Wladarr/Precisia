import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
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
import { calculateResults } from "../../utils/calc";
import { addRifle, getRifles, Rifle } from "../../utils/database";

export default function CalculatorScreen() {
  const router = useRouter();
  const [rifles, setRifles] = useState<Rifle[]>([]);

  const loadRifles = () => {
    const data = getRifles();
    setRifles(data);
  };
  useEffect(() => {
    loadRifles();
  }, []);

  const handleCalculate = () => {
    // 1. рахуємо
    const result = calculateResults(changeableParams);

    // 2. переходимо на екран 2 і передаємо результат
    router.push({
      pathname: "/results",
      params: {
        vertical: result.verticalMRAD.toFixed(2),
        horizontal: result.horizontalMRAD.toFixed(2),
      },
    });
  };

  const handleSaveRifle = () => {
    addRifle(
      changeableParams.rifleName,
      Number(changeableParams.cal),
      Number(changeableParams.barrelLength),
      Number(changeableParams.cuttingStep),
      changeableParams.cuttingSide,
    );

    alert("Rifle saved to DB");
  };

  const applyRiflePreset = (rifle: Rifle) => {
    setChangeableParams((prev) => ({
      ...prev,
      rifleName: rifle.name,
      cal: String(rifle.cal),
      barrelLength: String(rifle.barrelLength),
      cuttingStep: String(rifle.cuttingStep),
      cuttingSide: rifle.cuttingSide,
    }));
  };

  type Params = {
    rifleName: string;
    cal: string;
    barrelLength: string;
    cuttingStep: string;
    cuttingSide: string;
    opticsH: string;
    drag: "G1" | "G7";
    startSpeed: string;
    G1C: string;
    G7C: string;
    mass: string;
    windSpeed: string;
    windDirection: string;
    distance: string;
    temperature: string;
    humidity: string;
    pressure: string;
  };

  //db controls calls
  const [loadFromModal, setLoadFromVisible] = useState(false);

  // rifle modals calls
  const [rifNameModal, setRifNameVisible] = useState(false);
  const [barLenModal, setBarLenVisible] = useState(false);
  const [cutStepModal, setCutStepVisible] = useState(false);

  // optics modals calls
  const [opticsHeightModal, setOpticsHeightVisible] = useState(false);

  //cartridge modals calls
  const [dragModal, setDragVisible] = useState(false);
  const [startSpeedModal, setStartSpeedVisible] = useState(false);
  const [koeffModal, setKoeffVisible] = useState(false);
  const [massModal, setMassVisible] = useState(false);

  //environment modals calls
  const [winSpeedModal, setWinSpeedVisible] = useState(false);
  const [winDirectionModal, setWinDirectionVisible] = useState(false);
  const [distanceModal, setDistanceVisible] = useState(false);
  const [temperatureModal, setTemperatureVisible] = useState(false);
  const [humidityModal, setHumidityVisible] = useState(false);
  const [pressureModal, setPressureVisible] = useState(false);

  // getting all params
  const [changeableParams, setChangeableParams] = useState<Params>({
    //rifle
    rifleName: "Гвинтівка без назви",
    cal: "308",
    barrelLength: "20",
    cuttingStep: "10",
    cuttingSide: "Right",

    //optics
    opticsH: "69",

    //cartridge
    drag: "G7",
    startSpeed: "790",
    G1C: "473",
    G7C: "243",
    mass: "175",

    //environment
    windSpeed: "0",
    windDirection: "0",
    distance: "100",
    temperature: "10",
    humidity: "50",
    pressure: "1000",
  });

  //circle handler
  // const size = 250;
  // const radius = 100;
  // const center = size / 2;

  // const [angle, setAngle] = useState(0);

  // const pan = Gesture.Pan().onUpdate((event) => {
  //   const x = event.x;
  //   const y = event.y;

  //   const dx = x - center;
  //   const dy = y - center;

  //   let rad = Math.atan2(dy, dx);
  //   let deg = rad * (180 / Math.PI);

  //   deg = deg + 90;
  //   if (deg < 0) deg += 360;

  //   setAngle(Math.round(deg));
  // });

  // const knobX = center + radius * Math.cos(((angle - 90) * Math.PI) / 180);
  // const knobY = center + radius * Math.sin(((angle - 90) * Math.PI) / 180);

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
          <View style={[calculatorStyles.wrapper]}>
            <TouchableOpacity onPress={() => setRifNameVisible(true)}>
              <Text style={calculatorStyles.blockHeader}>
                {changeableParams.rifleName}
              </Text>
            </TouchableOpacity>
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
                <Text>.{changeableParams.cal} Winchester</Text>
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
                  <Text>{changeableParams.barrelLength} дюйм.</Text>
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
                <Text>1:{changeableParams.cuttingStep} дюйм.</Text>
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
                <Text>{changeableParams.cuttingSide}</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
          </View>
          <View
            style={[
              calculatorStyles.wrapper,
              { flexDirection: "row" },
              { justifyContent: "space-around" },
              { marginTop: 5 },
              { marginBottom: 10 },
            ]}
          >
            <TouchableOpacity style={jointStyles.btn} onPress={handleSaveRifle}>
              <Text>💾</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setLoadFromVisible(true)}
            >
              <Text>📥</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setStartSpeedVisible(false)}
            >
              <Text>✏️</Text>
            </TouchableOpacity>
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
            <TouchableOpacity
              onPress={() => setOpticsHeightVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Висота оптичного прицілу:</Text>
                <Text>{changeableParams.opticsH} мм</Text>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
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
                  <Text>{changeableParams.drag}</Text>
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
                <Text>.{changeableParams.cal} Winchester</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setStartSpeedVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Старт. швидкість:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{changeableParams.startSpeed} м/с</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setKoeffVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Коефіцієнт {changeableParams.drag}:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  {changeableParams.drag === "G7" ? (
                    <Text>0.{changeableParams.G7C}</Text>
                  ) : (
                    <Text>0.{changeableParams.G1C}</Text>
                  )}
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
                <Text>Довжина кулі:</Text>
                <Text>31.496 мм</Text>
                <Image
                  source={require("../../assets/lock.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setMassVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Маса:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{changeableParams.mass} grain</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={calculatorStyles.infoBlock}>
          <Image
            source={require("../../assets/cloud.png")}
            style={calculatorStyles.image}
            resizeMode="contain"
          />
          <View style={calculatorStyles.wrapper}>
            <Text style={calculatorStyles.blockHeader}>
              Налаштування погоди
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
            <TouchableOpacity
              onPress={() => setWinSpeedVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Швмдкість вітру:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{changeableParams.windSpeed} м/с</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setWinDirectionVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Напрям вітру:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{changeableParams.windDirection}°</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setDistanceVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Відстань до цілі:</Text>
                <Text>{changeableParams.distance} м</Text>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setTemperatureVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Температура:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{changeableParams.temperature}°С</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setHumidityVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Вологість:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{changeableParams.humidity}%</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setPressureVisible(true)}
              style={calculatorStyles.stats}
            >
              <View style={calculatorStyles.params}>
                <Text>Тиск:</Text>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Text>{changeableParams.pressure} гПа</Text>
                </View>
                <Image
                  source={require("../../assets/edit.png")}
                  style={calculatorStyles.icon}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity onPress={handleCalculate} style={jointStyles.btn}>
          <Text>Обрахувати поправки</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* modal section */}
      <Modal //rifle name
        visible={rifNameModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setRifNameVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Назва гвинтівки:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.rifleName}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, rifleName: text }))
              }
              // keyboardType="text"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setRifNameVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
              value={changeableParams.barrelLength}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, barrelLength: text }))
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
              value={changeableParams.cuttingStep}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, cuttingStep: text }))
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

      <Modal //load from db
        visible={loadFromModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setLoadFromVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={[calculatorStyles.modalWindow, { width: "90%" }]}>
            <ScrollView style={{ width: "100%" }}>
              <Text>Завантажити з галереї:</Text>
              <View style={calculatorStyles.divideLine}></View>
              {rifles.map((rifle) => (
                <View key={rifle.id} style={calculatorStyles.infoBlock}>
                  <View style={calculatorStyles.wrapper}>
                    <Text style={calculatorStyles.blockHeader}>
                      {rifle.name}
                    </Text>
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
                  <TouchableOpacity
                    onPress={() => {
                      applyRiflePreset(rifle);
                      setLoadFromVisible(false);
                    }}
                    style={[jointStyles.btn, { marginBottom: 10 }]}
                  >
                    <Text>Обрати</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <View style={calculatorStyles.divideLine}></View>
              <TouchableOpacity
                style={jointStyles.btn}
                onPress={() => setLoadFromVisible(false)}
              >
                <Text>Закрити</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* optic height here */}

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
                value={changeableParams.drag === "G7"}
                onValueChange={(value) =>
                  setChangeableParams((prev) => ({
                    ...prev,
                    drag: value ? "G7" : "G1",
                  }))
                }
                trackColor={{ false: "#4c5f49", true: "#8c926d" }}
                thumbColor={
                  changeableParams.drag === "G1" ? "#7f6553" : "#d29f4e"
                }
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

      <Modal //start speed
        visible={startSpeedModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setStartSpeedVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Початкова швидкість:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.startSpeed}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, startSpeed: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setStartSpeedVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //koeff
        visible={koeffModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setKoeffVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>
              Балістичний коефіцієнт {changeableParams.drag} (лише число після
              0):
            </Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={
                changeableParams[changeableParams.drag === "G7" ? "G7C" : "G1C"]
              }
              onChangeText={(text) =>
                setChangeableParams((prev) => ({
                  ...prev,
                  [prev.drag === "G7" ? "G7C" : "G1C"]: text,
                }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setKoeffVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //mass
        visible={massModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setMassVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Вага кулі:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.mass}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, mass: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setMassVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //wind speed
        visible={winSpeedModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setWinSpeedVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Швидкість вітру:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.windSpeed}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, windSpeed: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setWinSpeedVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //wind direction
        visible={winDirectionModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setWinDirectionVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Напрямок вітру:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.windDirection}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({
                  ...prev,
                  windDirection: text,
                }))
              }
              keyboardType="numeric"
            />

            {/* <GestureDetector gesture={pan}>
              <View>
                <Svg width={size} height={size}>
                  <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke="gray"
                    strokeWidth={4}
                    fill="none"
                  />

                  <Line
                    x1={center}
                    y1={center}
                    x2={knobX}
                    y2={knobY}
                    stroke="blue"
                    strokeWidth={4}
                  />

                  <Circle cx={knobX} cy={knobY} r={10} fill="blue" />
                </Svg>
              </View>
            </GestureDetector> */}

            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setWinDirectionVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //distance
        visible={distanceModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDistanceVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Дистанція:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.distance}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, distance: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setDistanceVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //temperature
        visible={temperatureModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setTemperatureVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Температура:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.temperature}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, temperature: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setTemperatureVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //humidity
        visible={humidityModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setHumidityVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Вологість:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.humidity}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, humidity: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setHumidityVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal //pressure
        visible={pressureModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setPressureVisible(false)}
      >
        <View style={calculatorStyles.modalBg}>
          <View style={calculatorStyles.modalWindow}>
            <Text>Тиск:</Text>
            <View style={calculatorStyles.divideLine}></View>
            <TextInput
              style={{
                borderBottomWidth: 1,
                borderColor: "#424d42",
                width: "95%",
                fontSize: 16,
              }}
              value={changeableParams.pressure}
              onChangeText={(text) =>
                setChangeableParams((prev) => ({ ...prev, pressure: text }))
              }
              keyboardType="numeric"
            />
            <TouchableOpacity
              style={jointStyles.btn}
              onPress={() => setPressureVisible(false)}
            >
              <Text>Закрити</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
