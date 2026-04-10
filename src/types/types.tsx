export type TQueryMethods = "GET" | "POST" | "PATCH" | "PUT" | "DELETE" | "UPDATE";

export type TOrderPlate = { id: number, count: number, price: number };

export type TOrderStatus = "init" | "wait" | "progress" | "ready" | "complite" | "archive";

export type TOrderType = "hall" | "togo" | "delivery";

export type TOrderTime = "now" | string;

export type TOrderPayment = "cash" | "transfer";

export type TOrderPaymentBank = "tbank" | "sber";

export type TDirection = "incr" | "decr";

export type TImageButton = "add" | "remove" | "info" | "reload" | "user";