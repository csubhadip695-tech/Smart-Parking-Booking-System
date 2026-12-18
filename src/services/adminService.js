import adminApi from "./adminApi";

/* =========================================
   ADMIN AUTHENTICATION
========================================= */

export const adminLogin = async (
  loginData
) => {
  const response =
    await adminApi.post(
      "/admin/login",
      loginData
    );

  return response.data;
};


/* =========================================
   ADMIN PROFILE
========================================= */

export const getAdminProfile =
  async () => {
    const response =
      await adminApi.get(
        "/admin/me"
      );

    return response.data;
  };


/* =========================================
   ADMIN DASHBOARD
========================================= */

export const getAdminDashboard =
  async () => {
    const response =
      await adminApi.get(
        "/admin/dashboard"
      );

    return response.data;
  };


/* =========================================
   ADMIN PARKING
========================================= */

export const getAllAdminParkings =
  async () => {
    const response =
      await adminApi.get(
        "/parking/admin/all"
      );

    return response.data;
  };


export const getAdminParkingById =
  async (id) => {
    const response =
      await adminApi.get(
        `/parking/${id}`
      );

    return response.data;
  };


export const createAdminParking =
  async (parkingData) => {
    const response =
      await adminApi.post(
        "/parking",
        parkingData
      );

    return response.data;
  };


export const updateAdminParking =
  async (
    id,
    parkingData
  ) => {
    const response =
      await adminApi.put(
        `/parking/${id}`,
        parkingData
      );

    return response.data;
  };


export const deleteAdminParking =
  async (id) => {
    const response =
      await adminApi.delete(
        `/parking/${id}`
      );

    return response.data;
  };


export const toggleAdminParkingStatus =
  async (id) => {
    const response =
      await adminApi.patch(
        `/parking/${id}/status`
      );

    return response.data;
  };


/* =========================================
   ADMIN SLOT MANAGEMENT
========================================= */

export const getAdminSlotSummary =
  async () => {
    const response =
      await adminApi.get(
        "/slots/admin/summary"
      );

    return response.data;
  };