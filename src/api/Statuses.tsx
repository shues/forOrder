import type { IStatus } from "../types/data";
import { fetchData } from "./Api";

const Statuses = {
    load
}

const core = "/statuses";

function load(callback: (res: { ok: boolean, data: IStatus[] | [], error: string }) => void) {
    fetchData("GET", core).then(callback);
}

export default Statuses;