import { Platform } from "react-native";

const HOST = Platform.OS === "android" ? "192.168.1.10" : "localhost";
const DEFAULT_API_BASE = `http://${HOST}:5001/api`;
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? DEFAULT_API_BASE;