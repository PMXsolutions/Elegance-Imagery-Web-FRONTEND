import axios from "axios";

export const baseURL = "https://profitmax-001-site26.ktempurl.com/api";

const privateHttp = axios.create({
  baseURL: baseURL,
});

const publicHttp = axios.create({
  baseURL: baseURL,
  // timeout: 20000,
});

export { privateHttp, publicHttp };
