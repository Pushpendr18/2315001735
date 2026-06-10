import axios from "axios";
import { logger } from "../middleware/logger";

const TOKEN = import.meta.env.VITE_AUTH_TOKEN;
console.log("TOKEN =", TOKEN);
const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

export const getNotifications = async () => {
  return logger(async () => {
    const response = await axios.get(API_URL, {
      headers: {
        Authorization:  TOKEN,
      },
    });

    return response.data;
  });
};