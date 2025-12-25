import AsyncStorage from "@react-native-async-storage/async-storage";

export const save = (key, value) => AsyncStorage.setItem(key, JSON.stringify(value));
export const get = async (key) => JSON.parse(await AsyncStorage.getItem(key));
export const remove = (key) => AsyncStorage.removeItem(key);
