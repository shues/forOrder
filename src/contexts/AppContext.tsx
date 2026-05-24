import React, { type ReactNode } from "react";
import type { ICategoryInfo, IClientInfo, IOrderInfo, IPlateInfo, IStatus } from "../types/data";
import type { TAppMode, TDirection, TOrderPayment, TOrderStatus, TOrderTime, TOrderType } from "../types/types";

interface IAppContext {
    theme: string;
    clientInfo: IClientInfo;
    order: IOrderInfo;
    plates: IPlateInfo[] | [];
    categories: ICategoryInfo[] | [];
    appMode: TAppMode;
    statuses: IStatus[] | [];
    updateTheme: (s: string) => void;
    updateCurrentPage: (n: ReactNode) => void;
    updateOrderPlate: (id: number, price: number, direction: TDirection) => void;
    updateOrderProperty: (property: string, value: TOrderStatus | TOrderType | TOrderTime | boolean | TOrderPayment) => void;
    updateOrder: (order: IOrderInfo) => void;
    resetOrder: () => void;
    updateAppMode: (m: TAppMode) => void;
};

export const AppContext = React.createContext<IAppContext | undefined>(undefined);