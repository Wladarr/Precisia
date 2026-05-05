import { StyleSheet } from "react-native";

export const jointStyles = StyleSheet.create({
  mainBg: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#dcceaa",
    //#d6e6f2
    padding: 8,
  },
  btn: {
    backgroundColor: "#8c926d",
    textAlign: "center",
    marginTop: 10,
    padding: 10,
    borderRadius: 5,
  },
});

export const loadingStyles = StyleSheet.create({
  logo: {
    margin: 24,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  quote: {
    marginTop: 10,
    marginLeft: 20,
    fontSize: 15,
    fontStyle: "italic",
    textAlign: "center",
  },
});

export const menuStyles = StyleSheet.create({
  menuBg: {
    flex: 1,
    justifyContent: "flex-start",
    backgroundColor: "#dcceaa",
    //#d6e6f2
    padding: 8,
  },
  logo: {
    marginTop: 50,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  quote: {
    marginTop: 10,
    marginLeft: 20,
    fontSize: 15,
    fontStyle: "italic",
    textAlign: "center",
  },
  list: {
    marginTop: 30,
  },
});

export const calculatorStyles = StyleSheet.create({
  infoBlock: {
    justifyContent: "flex-start",
    alignItems: "center",
    padding: 0,
    backgroundColor: "#b5b08b",
    borderRadius: 5,
    width: "95%",
    // minHeight: 1,
    marginTop: 50,
  },
  image: {
    width: "90%",
    height: 180,
    opacity: 0.6,
  },
  icon: {
    width: 20,
    height: 20,
    opacity: 0.6,
    // backgroundColor: "yellow",
  },
  wrapper: {
    width: "90%",
  },
  blockHeader: {
    marginTop: 30,
    fontWeight: "bold",
    fontSize: 20,
  },
  divideLine: {
    width: "95%",
    height: 1,
    marginTop: 10,
    backgroundColor: "#424d42",
  },
  stats: {
    width: "95%",
    marginTop: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderColor: "#424d42",
    flex: 1,
    flexDirection: "row",
    // backgroundColor: "red",
  },
  params: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    // paddingLeft: "25%",
    // paddingRight: "5%",
    // marginLeft: "30%",
    // backgroundColor: "red",
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalWindow: {
    backgroundColor: "#d7c8b1",
    width: 250,
    padding: 20,
    borderRadius: 8,
    alignItems: "center",
  },
});
