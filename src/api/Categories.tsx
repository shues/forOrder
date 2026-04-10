import type { ICategoryInfo } from "../types/data";
import { fetchData } from "./Api";

const Categories = {
    load,
}

const core = "/categories";

function load(clientId: number, callback: (res: { ok: boolean, data: ICategoryInfo[], error: string }) => void) {
    fetchData("GET", core + "/" + clientId).then(callback).catch(err => console.log(err));
}

export default Categories;