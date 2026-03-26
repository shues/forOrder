import type { IOrderInfo } from "../types/data";
import { fetchData } from "./Api";

const Orders = {
    create,
    read,
    getStatus,
}

const core = "/orders";

function create(order: IOrderInfo, callback: (res: { ok: boolean, data: IOrderInfo, error: string }) => void) {
    fetchData("POST", core, JSON.stringify(order)).then(callback);
}

function read(id: number, callback: (res: { ok: boolean, data: IOrderInfo, error: string }) => void) {
    fetchData("GET", core + "/" + id).then(callback);
}

function getStatus(id: number, callback: (res: { ok: boolean, data: number, error: string }) => void) {
    fetchData("GET", core + "/status/" + id).then(callback);
}

export default Orders;