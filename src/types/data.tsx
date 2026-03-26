import type { TOrderPlate, TOrderStatus, TQueryMethods } from "./types";

interface IHeaders {
    [header: string]: string;
}

export interface IQueryParameters {
    method: TQueryMethods;
    headers: IHeaders;
    body?: string;
}

export interface ICategoryInfo {
    id: number;
    client_id: number;
    name: string;
    description: string;
}

export interface IPlateInfo {
    id: number;
    category_id: number;
    client_id: number;
    name: string;
    description: string;
    img: string;
    is_busines_lunch: boolean;
    price: number;
    weight: number;
}

export interface IOrderInfo {
    id: number;
    client_id: number;
    plates: TOrderPlate[] | [];
    status: TOrderStatus;
    number?: string;
    sum?: number;
    data?: string;
}

export interface IClientInfo {
    id: number;
    name: string;
}