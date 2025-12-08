// frontend/src/redux/slices/chatSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as chatService from "../../services/chatService";

export const sendMessage = createAsyncThunk(
  "chat/sendMessage",
  async ({ message, sessionId, rolePlay }, { rejectWithValue }) => {
    try {
      const response = await chatService.sendMessage(message, sessionId, rolePlay);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getChatHistory = createAsyncThunk(
  "chat/getHistory",
  async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
    try {
      const response = await chatService.getChatHistory(page, limit);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getSession = createAsyncThunk(
  "chat/getSession",
  async (sessionId, { rejectWithValue }) => {
    try {
      const response = await chatService.getSession(sessionId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteSession = createAsyncThunk(
  "chat/deleteSession",
  async (sessionId, { rejectWithValue }) => {
    try {
      await chatService.deleteSession(sessionId);
      return sessionId;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  messages: [],
  currentSessionId: null,
  sessions: [],
  loading: false,
  sending: false,
  error: null,
  rolePlay: null,
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.messages = [];
      state.currentSessionId = null;
    },
    setRolePlay: (state, action) => {
      state.rolePlay = action.payload;
      state.messages = [];
      state.currentSessionId = null;
    },
    addUserMessage: (state, action) => {
      state.messages.push({
        role: "user",
        content: action.payload,
        timestamp: new Date().toISOString(),
      });
    },
  },
  extraReducers: (builder) => {
    builder
      // Send Message
      .addCase(sendMessage.pending, (state) => {
        state.sending = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false;
        state.messages.push({
          role: "assistant",
          content: action.payload.message,
          timestamp: new Date().toISOString(),
        });
        if (action.payload.sessionId) {
          state.currentSessionId = action.payload.sessionId;
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload?.message || "Failed to send message";
      })
      // Get History
      .addCase(getChatHistory.pending, (state) => {
        state.loading = true;
      })
      .addCase(getChatHistory.fulfilled, (state, action) => {
        state.loading = false;
        state.sessions = action.payload.sessions;
      })
      .addCase(getChatHistory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to load history";
      })
      // Get Session
      .addCase(getSession.pending, (state) => {
        state.loading = true;
      })
      .addCase(getSession.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload.session.messages;
        state.currentSessionId = action.payload.session._id;
        state.rolePlay = action.payload.session.rolePlay;
      })
      .addCase(getSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to load session";
      })
      // Delete Session
      .addCase(deleteSession.fulfilled, (state, action) => {
        state.sessions = state.sessions.filter(s => s._id !== action.payload);
        if (state.currentSessionId === action.payload) {
          state.messages = [];
          state.currentSessionId = null;
        }
      });
  },
});

export const { clearMessages, setRolePlay, addUserMessage } = chatSlice.actions;
export default chatSlice.reducer;