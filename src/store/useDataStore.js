import { create } from "zustand";
import axiosInstance from "./axiosInstance";

const useDataStore = create((set) => ({
  avail: [],
  loadingAvail: false,
  errorAvail: null,
  price: [],
  loadingPrice: false,
  errorPrice: null,
  appointment: [],
  loadingAppointment: false,
  errorAppointment: null,
  payment: [],
  loadingPayment: false,
  errorPayment: null,
  loadingFrontImages: false,
  errorFrontImages: null,
  frontImages: null,
  loadingGallery: false,
  errorGallery: null,
  galleryImages: [],
  loadingAllFrontImages: false,
  errorAllFrontImages: null,
  allFrontImages: [],

  fetchAvailability: async () => {
    set({ loadingAvail: true, errorAvail: null });
    try {
      const response = await axiosInstance.get(
        "/Availabilities/get_all_availabilities"
      ); // Fetch availability data
      set({ avail: response.data || [], loadingAvail: false });
    } catch (error) {
      set({ errorAvail: error.message, loadingAvail: false });
    }
  },

  fetchServicePrice: async () => {
    set({ loadingPrice: true, errorPrice: null });
    try {
      const response = await axiosInstance.get("/ServicePrices/get_all"); // Fetch availability data
      set({ price: response.data || [], loadingPrice: false });
    } catch (error) {
      set({ errorPrice: error.message, loadingPrice: false });
    }
  },

  fetchAppointment: async () => {
    set({ loadingAppointment: true, errorAppointment: null });
    try {
      const response = await axiosInstance.get("/Appointments/get_appointment"); // Fetch availability data
      set({ appointment: response.data || [], loadingAppointment: false });
    } catch (error) {
      set({ errorAppointment: error.message, loadingAppointment: false });
    }
  },

  fetchPaymentHistory: async () => {
    set({ loadingPayment: true, errorPayment: null });
    try {
      const response = await axiosInstance.get("/Payments/get_all"); // Fetch availability data
      set({ payment: response.data || [], loadingPayment: false });
    } catch (error) {
      set({ errorPayment: error.message, loadingPayment: false });
    }
  },
  fetchFrontImages: async () => {
    set({ loadingFrontImages: true, errorFrontImages: null });
    try {
      const response = await axiosInstance.get("/FrontPages/get_images"); // Fetch availability data
      set({ frontImages: response.data || [], loadingFrontImages: false });
    } catch (error) {
      set({ errorFrontImages: error.message, loadingFrontImages: false });
    }
  },
  fetchGallery: async () => {
    set({ loadingGallery: true, errorGallery: null });
    try {
      const response = await axiosInstance.get("/Galleries/get_all"); // Fetch gallery data
      set({ galleryImages: response.data || [], loadingGallery: false });
    } catch (error) {
      set({ errorGallery: error.message, loadingGallery: false });
    }
  },
  fetchAllFrontImages: async () => {
    set({ loadingGallery: true, errorGallery: null });
    try {
      const response = await axiosInstance.get("/FrontPages/get_all"); // Fetch gallery data
      set({
        allFrontImages: response.data || [],
        loadingAllFrontImages: false,
      });
    } catch (error) {
      set({ errorAllFrontImages: error.message, loadingAllFrontImages: false });
    }
  },
}));

export default useDataStore;
