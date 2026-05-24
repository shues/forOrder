import type { IQueryParameters } from "../types/data";
import type { TQueryMethods } from "../types/types";
import Categories from "./Categories";
import Client from "./Client";
import Orders from "./Orders";
import Plates from "./Plates";
import Statuses from "./Statuses";

const globalServer = import.meta.env.VITE_GLOBAL_SERVER;

const Api = {
    Categories,
    Plates,
    Client,
    Orders,
    Statuses,
};

export async function fetchData(method: TQueryMethods, url: string, data: string = "") {

    // const token: string = getTokenFromLocaleStorage();
    // if (!noToken) {
    //     if (token === "") {
    //         console.log("no token");
    //         return;
    //     }
    // }

    const parameters: IQueryParameters = {
        method: method,
        headers: {
            "Content-type": "application/json",
            // "Authorization": `Bearer ${token}`
        }
    };

    if (method !== "GET") {
        parameters.body = data;
    }

    return fetch(globalServer + url, parameters)
        .then(res => {
            if (res.status === 200) {
                return res.json();
            }
            throw new Error("Ошибка сервера " + res.status);
        })
        .catch(err => serverError(err))
        .finally(() => { })
}

function serverError(err: string) {
    if (err === "wrong token") {

    }
    console.log(err);
}

export default Api;