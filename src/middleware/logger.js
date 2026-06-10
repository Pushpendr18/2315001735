export const logger = async (apiCall) => {
  console.log("Request Started");

  try {
    const response = await apiCall();
    console.log("Response:", response);
    return response;
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
};