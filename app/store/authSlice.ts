import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";

type AuthState = {
  user: string | null;
  token: string | null;
  role: string | null;
  loading: boolean;
};

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  role: null,
};

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }: { username: string; password: string }) => {
    const res = await fetch("http://localhost:4000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error("Login failed");
    return res.json();
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(
      loginUser.fulfilled,
      (state, action: PayloadAction<{ access_token: string }>) => {
        const token = action.payload.access_token;
        const payload = JSON.parse(atob(token.split(".")[1]));
        state.token = token;
        state.user = payload.username;
        state.role = payload.role;
        state.loading = false;
      }
    );
    builder.addCase(loginUser.rejected, (state) => {
      state.loading = false;
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
