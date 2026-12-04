import Inventory from "../module/inventory.model.js";

const checkAndReduceInventory = async (userReq) => {
  try {
    const deducted = [];
    for (const item of userReq) {
      const { medicineID, manufacturingDate, expiryDate, quantity } = item;

      const StockChaking = await Inventory.findOne({
        medicineId: medicineID,
        manufacturingDate: manufacturingDate,
        expiryDate: expiryDate,
      });

      if (!StockChaking) throw new Error("Can't find the Data");

      console.log(StockChaking.quantity);

      const qty = Number(quantity);
      if (!qty || qty <= 0) throw new Error("Invalid quantity");

      // checks stock and deducts in one atomic step
      const doc = await Inventory.findOneAndUpdate(
        {
          medicineId: medicineID,
          manufacturingDate: manufacturingDate,
          expiryDate: expiryDate,
          quantity: { $gte: quantity },
        },
        { $inc: { quantity: -quantity } },
        {
          returnDocument: "after",
        },

        { new: true },
      );

      if (!doc) {
        throw new Error(`Medicine ${medicineID}: not found or not enough stock`);
      }

      deducted.push({ id: doc._id, quantity });
    }

    return deducted;
  } catch (error) {
    // undo earlier deductions if any item failed
    // for (const d of deducted) {
    //   await Inventory.updateOne({ _id: d.id }, { $inc: { quantity: d.quantity } });
    // }
  }
};

export default checkAndReduceInventory;
