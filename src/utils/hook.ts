import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "../store/store"

type UseDispatchFunction = () => AppDispatch
export const useCartDispath:UseDispatchFunction = useDispatch
export const useCartSelector: TypedUseSelectorHook<RootState> = useSelector; 