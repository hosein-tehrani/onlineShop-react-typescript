import { useDispatch } from "react-redux"
import { AppDispatch } from "../store/store"

type UseDispatchFunction = () => AppDispatch
export const useCartDispath:UseDispatchFunction = useDispatch