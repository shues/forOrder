import type { IPlateInfo } from "../types/data";
import { fetchData } from "./Api";

const Plates = {
    load,
};

const core = "/plates";

function load(clientId: number, callback: (res: { ok: boolean, data: IPlateInfo[], error: string }) => void) {
    fetchData("GET", core + "/" + clientId).then(callback).catch(err => console.log(err));
}

export default Plates;