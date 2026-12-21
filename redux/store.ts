import { configureStore } from "@reduxjs/toolkit";
import modalReducer from  "./slices/modalSlice"
import authReducer from "./slices/authSlice"

export const makeStore = () => {
  return configureStore({
    reducer: {
      modal:modalReducer,
      auth: authReducer
    },
    devTools:true,
  });
};
export type  AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>
export type AppDispatch = AppStore["dispatch"];