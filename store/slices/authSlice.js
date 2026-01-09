import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import request from "@/services/api";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data, { rejectWithValue }) => {
    try {
      const res = await request.post("/auth/login", data);
      return res.data;
    } catch {
      return rejectWithValue("Invalid username or password");
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
    isAuth: false,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.token = null;
      state.isAuth = false;
      localStorage.removeItem("token");
    },
    loadToken(state) {
      const token = localStorage.getItem("token");
      if (token) {
        state.token = token;
        state.isAuth = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.isAuth = true;
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, loadToken } = authSlice.actions;
export default authSlice.reducer;
