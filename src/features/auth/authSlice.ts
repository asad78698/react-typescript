import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { user, authState } from "./authTypes";

import { saveUser, getUser, removeUser } from "../../utils/storage";

const initialState: authState = {

    user: getUser(),
    isAuthenticated: !!getUser()
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action: PayloadAction<user>) => {
            state.user = action.payload;
            state.isAuthenticated = true
            saveUser(action.payload);
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false
            removeUser();
        },

        register: (state, action: PayloadAction<user>) => {
            state.user = action.payload,
                state.isAuthenticated = true
            saveUser(action.payload);
        },

    },
});

export const { login, logout, register } = authSlice.actions;
export default authSlice.reducer
