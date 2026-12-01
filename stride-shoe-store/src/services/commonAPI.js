import axios from "axios";

export const commonAPI = async (httpMethod, url, reqBody) => {
  const reqConfig = {
    method: httpMethod,
    url,
    data: reqBody,
    headers: { "Content-Type": "application/json" }
  };

  try {
    return await axios(reqConfig);
  } catch (err) {
    return err.response || err;
  }
};