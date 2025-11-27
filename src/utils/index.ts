import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import * as Device from "expo-device";
import { router } from "expo-router";
import { Dimensions } from "react-native";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
export { windowHeight, windowWidth };

export const saveData = async (task: any) => {
  try {
    const jsonValue = JSON.stringify(task);
    await AsyncStorage.setItem("tasks", jsonValue);
  } catch (e) {
    // saving error
    console.log("error: saveData ", e);
  }
};
export const resetTasksData = async () => {
  try {
    await AsyncStorage.removeItem("tasks");
    await AsyncStorage.removeItem("user");
    router.navigate("/");
  } catch (e) {
    console.log(e, "error : resetTasksData");
  }
};
export const loadData = async (id: string) => {
  try {
    const value = await AsyncStorage.getItem("tasks");
    if (value !== null) {
      console.log(JSON.parse(value), "valuee");
      return JSON.parse(value);
    }
  } catch (e) {
    // error reading value
    console.log("error : loadData", e);
  }
};

export const initUser = async () => {
  try {
    const user = {
      userId: Device.modelId + Device.modelName + Crypto.randomUUID(),
      createdAt: new Date(),
      device: Device,
      usageTokens: { input: 0, output: 0 },
    };

    await AsyncStorage.setItem("user", JSON.stringify(user));
    return "success";
  } catch (e) {
    // error reading value
    console.log("error : initUser", e);
  }
};

export const isFreshStart = async () => {
  try {
    const user = await AsyncStorage.getItem("user");
    return user;
  } catch (e) {
    console.log("error e: isFreshStart", e);
  }
};
