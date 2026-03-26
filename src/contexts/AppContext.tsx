import React, { type ReactNode } from "react";
import type { ICategoryInfo, IClientInfo, IOrderInfo, IPlateInfo } from "../types/data";
import type { TDirection, TOrderStatus } from "../types/types";

interface IAppContext {
    theme: string;
    clientInfo: IClientInfo;
    order: IOrderInfo;
    plates: IPlateInfo[] | [];
    categories: ICategoryInfo[] | [];
    updateTheme: (s: string) => void;
    updateCurrentPage: (n: ReactNode) => void;
    updateOrderPlate: (id: number, price: number, direction: TDirection) => void;
    updateOrderStatus: (status: TOrderStatus) => void;
    updateOrder: (order: IOrderInfo) => void;
    resetOrder: () => void;
};

export const AppContext = React.createContext<IAppContext | undefined>(undefined);