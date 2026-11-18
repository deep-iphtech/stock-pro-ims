import { literal } from "sequelize";
import { Warehouse } from "../../models/Warehouse.js";
import { BaseService } from "../base/base.service.js";
export class WarehouseService extends BaseService {
    constructor() {
        super(Warehouse);
    }
    // Products are linked to a warehouse only through inventory and order items.
    async findAll() {
        return Warehouse.findAll({
            attributes: {
                include: [
                    [
                        literal(`
            NOT (
              EXISTS (
                SELECT 1
                FROM ims_inventory i
                WHERE i.warehouse_id = "Warehouse"."id"
              )
              OR EXISTS (
                SELECT 1
                FROM ims_order_items oi
                WHERE oi.warehouse_id = "Warehouse"."id"
              )
            )
          `),
                        "isDeletable",
                    ],
                ],
            },
        });
    }
}
export default new WarehouseService();
