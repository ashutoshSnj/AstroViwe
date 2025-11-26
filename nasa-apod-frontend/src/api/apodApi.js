const BASE_URL = "http://localhost:8080/api/apod"; // your Spring Boot URL

export const getTodayAPOD = async () => {
  const res = await fetch(`${BASE_URL}/today`);
  return res.json();
};

export const getAPODByDate = async (date) => {
  const res = await fetch(`${BASE_URL}/${date}`);
  return res.json();
};
