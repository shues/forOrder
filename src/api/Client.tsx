import type { IClientInfo } from "../types/data";
import { fetchData } from "./Api";

const Client = {
    read,
}

const core = "/clients";

function read(id: number, callback: (res: { ok: boolean, data: IClientInfo, error: string }) => void) {
    fetchData("GET", core + '/' + id).then(callback).catch(err => console.log(err));
}

export default Client;