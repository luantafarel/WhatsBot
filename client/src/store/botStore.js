import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const useBotStore = create((set, get) => ({
  bots: [],
  currentBot: null,
  loading: false,
  error: null,

  // Fetch all bots
  fetchBots: async () => {
    set({ loading: true });
    try {
      const response = await axios.get(`${API_URL}/bots`);
      set({ bots: response.data, error: null });
    } catch (error) {
      set({ error: error.message });
    } finally {
      set({ loading: false });
    }
  },

  // Create new bot
  createBot: async (botData) => {
    set({ loading: true });
    try {
      const response = await axios.post(`${API_URL}/bots`, botData);
      set((state) => ({
        bots: [...state.bots, response.data],
        error: null,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Get single bot
  fetchBot: async (botId) => {
    set({ loading: true });
    try {
      const response = await axios.get(`${API_URL}/bots/${botId}`);
      set({ currentBot: response.data, error: null });
      return response.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Update bot
  updateBot: async (botId, botData) => {
    set({ loading: true });
    try {
      const response = await axios.put(`${API_URL}/bots/${botId}`, botData);
      set((state) => ({
        bots: state.bots.map((b) => (b.id === botId ? response.data : b)),
        currentBot: response.data,
        error: null,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Delete bot
  deleteBot: async (botId) => {
    set({ loading: true });
    try {
      await axios.delete(`${API_URL}/bots/${botId}`);
      set((state) => ({
        bots: state.bots.filter((b) => b.id !== botId),
        error: null,
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Activate bot
  activateBot: async (botId) => {
    set({ loading: true });
    try {
      const response = await axios.post(`${API_URL}/bots/${botId}/activate`);
      set((state) => ({
        bots: state.bots.map((b) =>
          b.id === botId ? { ...b, active: true } : b
        ),
        error: null,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Deactivate bot
  deactivateBot: async (botId) => {
    set({ loading: true });
    try {
      const response = await axios.post(`${API_URL}/bots/${botId}/deactivate`);
      set((state) => ({
        bots: state.bots.map((b) =>
          b.id === botId ? { ...b, active: false } : b
        ),
        error: null,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Add response handler
  addResponseHandler: async (botId, trigger, response) => {
    set({ loading: true });
    try {
      const res = await axios.post(`${API_URL}/bots/${botId}/responses`, {
        trigger,
        response,
      });
      set((state) => ({
        currentBot: {
          ...state.currentBot,
          responses: [...state.currentBot.responses, res.data],
        },
        error: null,
      }));
      return res.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Update response handler
  updateResponseHandler: async (botId, responseId, trigger, response) => {
    set({ loading: true });
    try {
      const res = await axios.put(
        `${API_URL}/bots/${botId}/responses/${responseId}`,
        { trigger, response }
      );
      set((state) => ({
        currentBot: {
          ...state.currentBot,
          responses: state.currentBot.responses.map((r) =>
            r.id === responseId ? res.data : r
          ),
        },
        error: null,
      }));
      return res.data;
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Delete response handler
  deleteResponseHandler: async (botId, responseId) => {
    set({ loading: true });
    try {
      await axios.delete(`${API_URL}/bots/${botId}/responses/${responseId}`);
      set((state) => ({
        currentBot: {
          ...state.currentBot,
          responses: state.currentBot.responses.filter(
            (r) => r.id !== responseId
          ),
        },
        error: null,
      }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  // Helpers
  setBots: (bots) => set({ bots }),
  setCurrentBot: (bot) => set({ currentBot: bot }),
  clearError: () => set({ error: null }),
  addBot: (bot) => set((state) => ({ bots: [...state.bots, bot] })),
  updateBotInList: (botId, updates) =>
    set((state) => ({
      bots: state.bots.map((b) => (b.id === botId ? { ...b, ...updates } : b)),
    })),
}));
