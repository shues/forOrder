import type { IOrderInfo } from "../types/data";
import { fetchData } from "./Api";

const Orders = {
    create,
    read,
    getStatus,
    update,
    loadHistory,
}

const core = "/orders";

function create(order: IOrderInfo, callback: (res: { ok: boolean, data: IOrderInfo, error: string }) => void) {
    fetchData("POST", core, JSON.stringify(order)).then(callback).catch(err => console.log(err));
}

function read(id: number, callback: (res: { ok: boolean, data: IOrderInfo, error: string }) => void) {
    fetchData("GET", core + "/" + id).then(callback).catch(err => console.log(err));
}

function getStatus(id: number, callback: (res: { ok: boolean, data: number, error: string }) => void) {
    fetchData("GET", core + "/status/" + id).then(callback).catch(err => console.log(err));
}

function update(data: IOrderInfo, callback: (res: { ok: boolean, data: IOrderInfo, error: string }) => void) {
    fetchData("UPDATE", core, JSON.stringify(data)).then(callback).catch(err => console.log(err));
}

function loadHistory(ids: number[], callback: (res: { ok: boolean, data: IOrderInfo[], error: string }) => void) {
    fetchData("POST", core + "/history", JSON.stringify({ ids: ids })).then(callback).catch(err => console.log(err));
}

export default Orders;