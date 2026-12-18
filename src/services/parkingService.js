import api from "./api";

// ===============================
// GET ALL ACTIVE PARKINGS
// GET /api/parking
// ===============================
export const getParkings = async () => {
  const response = await api.get("/parking");

  return response.data;
};

// ===============================
// GET SINGLE PARKING
// GET /api/parking/:id
// ===============================
export const getParkingById = async (id) => {
  const response = await api.get(
    `/parking/${id}`
  );

  return response.data;
};

// ===============================
// CREATE PARKING
// ADMIN ONLY
// POST /api/parking
// ===============================
export const createParking = async (
  parkingData
) => {
  const response = await api.post(
    "/parking",
    parkingData
  );

  return response.data;
};

// ===============================
// UPDATE PARKING
// ADMIN ONLY
// PUT /api/parking/:id
// ===============================
export const updateParking = async (
  id,
  parkingData
) => {
  const response = await api.put(
    `/parking/${id}`,
    parkingData
  );

  return response.data;
};

// ===============================
// DELETE PARKING
// ADMIN ONLY
// DELETE /api/parking/:id
// ===============================
export const deleteParking = async (id) => {
  const response = await api.delete(
    `/parking/${id}`
  );

  return response.data;
};