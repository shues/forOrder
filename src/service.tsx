import type { IOrderInfo } from "./types/data";

export function setTokenToLocaleStorage(token: string) {
    localStorage.setItem("authToken", token);
}

export function getTokenFromLocaleStorage() {
    const authToken = localStorage.getItem("authToken");
    if (authToken === null) {
        return "";
    }
    return authToken;
}

export function removeTokenFromLocaleStorage() {
    localStorage.removeItem("authToken");
}


export function saveOrderIdToLocaleStorage(id: number) {
    localStorage.setItem("orderId", String(id));
}

export function getOrderIdFromLocaleStorage() {
    return localStorage.getItem("orderId");
}

export function clearOrderIdFromLocaleStorage(){
    localStorage.removeItem("orderId");
}

export function getTotalOrdersValues(order: IOrderInfo) {
    const selectedPlates = order.plates.filter(plate => plate.count > 0);
    const totalCount = selectedPlates.reduce((sum, plate) => { return plate.count + sum }, 0);
    const totalSum = selectedPlates.reduce((sum, plate) => { return plate.count * plate.price + sum }, 0);
    return { totalSum, totalCount, selectedPlates };
}