import { Warehouse } from "../../models/Warehouse.js";
import { BaseService } from "../base/base.service.js";
export declare class WarehouseService extends BaseService<Warehouse> {
    constructor();
    findAll(): Promise<Warehouse[]>;
}
declare const _default: WarehouseService;
export default _default;
