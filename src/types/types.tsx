export type TQueryMethods = "GET" | "POST" | "PATCH" | "PUT" | "DELETE" | "UPDATE";

export type TOrderPlate = { id: number, count: number, price: number };

export type TOrderStatus = "init" | "wait" | "progress" | "ready" | "complite" | "archive";

export type TDirection = "incr" | "decr";