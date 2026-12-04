import Inventory from "../module/inventory.model.js";

const findMedicin = async (data) => {
  const { medicineID, manufacturingDate, expiryDate } = data;
  const StockChaking = await Inventory.findOne({
    medicineId: medicineID,
    manufacturingDate: manufacturingDate,
    expiryDate: expiryDate,
  });

  console.log(StockChaking);
};

export default findMedicin;
