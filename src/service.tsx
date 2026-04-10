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
    const orders_id = getOrdersIdFromLocaleStorage();
    orders_id.push(id);
    localStorage.setItem("orders_id", JSON.stringify(orders_id));
}

export function getOrdersIdFromLocaleStorage(): number[] {
    const item = localStorage.getItem("orders_id");
    let orders_id: number[] = [];
    if (item !== null) {
        if (Array.isArray(JSON.parse(item))) {
            orders_id = JSON.parse(item);
        }
    }
    return orders_id;
}

export function clearOrdersIdFromLocaleStorage() {
    localStorage.removeItem("orders_id");
}

export function getTotalOrdersValues(order: IOrderInfo) {
    const selectedPlates = order.plates.filter(plate => plate.count > 0);
    const totalCount = selectedPlates.reduce((sum, plate) => { return plate.count + sum }, 0);
    const totalSum = selectedPlates.reduce((sum, plate) => { return plate.count * plate.price + sum }, 0);
    return { totalSum, totalCount, selectedPlates };
}

export function formatDate(date: Date): string {

    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return `${addZero(day)}.${addZero(month)}.${year}`;
}

function addZero(value: number): string {
    if (value < 10) {
        return "0" + value;
    }
    return String(value);
}

export function generateDateList(days: number): string[] {
    const now = new Date();
    const res: string[] = [];
    for (let i = 1; i < days + 1; i++) {
        now.setDate(now.getDate() + 1);
        res.push(formatDate(now));
    }
    return res;
}

export function generateTimesList(today: boolean): string[] {
    const res: string[] = [];
    const maxHours = 21;
    let startHours = 10;
    let startMinutes = 0;
    if (today) {
        const now = new Date();
        const h = now.getHours();
        const m = now.getMinutes();
        if (m >= 30) {
            startHours = h + 1;
            startMinutes = 30;
        } else {
            startHours = h + 1;
            startMinutes = 0;
        }
    }

    while (startHours < maxHours) {
        res.push(`${startHours}:${startMinutes === 0 ? "00" : startMinutes}`);
        if (startMinutes === 0) {
            startMinutes = 30;
        } else {
            startMinutes = 0;
            startHours++;
        }
    }

    return res;
}