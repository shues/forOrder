import type { TOrderPayment, TOrderPlate, TOrderStatus, TOrderTime, TOrderType, TQueryMethods } from "./types";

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
    id: number; //Идентификатор заказа в системе
    client_id: number; // Идентификатор клиента которому назначается заказ
    plates: TOrderPlate[] | []; // Список блюд в заказе
    status: TOrderStatus; // Статус готовности заказа
    status_id?: number;
    number?: string;    // Номер заказа в системе клиента
    sum?: number;   // Сумма заказа
    data?: string;  // Дата формирования заказа
    type: TOrderType;   // Тип заказа - в зале, упаковать с собой, оформить доставку.
    sheduled: boolean; // Приготовить сразу или позже
    for_time: TOrderTime;   // Приготовить ко времени
    for_date: string;   // Приготовить к дате.
    address: string;   // Адрес куда доставить
    phone: string;  // Телефон заказчика для связи
    method_of_payment: TOrderPayment;   //Способ оплаты
    status_of_payment: number; // оплачен ли заказ
    comment: string;
}

export interface IClientInfo {
    id: number;
    name: string;
}

export interface IStatus {
    id: number;
    name: string;
}