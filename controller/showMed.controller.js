import MedicalShopOwner from "../module/medicalShopOwner.module.js";
import Inventory from "../module/inventory.model.js";
import Medicine from "../module/medinfo.model.js";

// This function showes med ower his/her stock details

// there is 3 part in this program

// 1st thing get owner object id from jwt tokken
// using owner object id I can qurry owner inventory
// getting inventory value's I will get medicin ID using medicin ID I will medicin details
// owner --> inventory --> medicin
const showMed = async (req, res) => {
  // This function will give you the owner information
  try {
    const { _id } = await MedicalShopOwner.findOne({ _id: req.body.id });
    if (!_id) throw new Error("problem in authentication");
    // This will save owner inventory data
    const inventoryData = await Inventory.find({ ownerId: _id });
    if (!inventoryData) return [];
    // This will store medicin name ifromation
    const medicinDataSet = [];
    // This part help me to get owner Medicin data
    for (const medicin of inventoryData) {
      const { _id, medicineId, quantity, manufacturingDate, expiryDate, discount } = medicin;
      const medValue = await Medicine.findOne({ _id: medicineId });
      const medInfo = {};
      if (!medValue) throw new Error(" Is not found ");
      const { name, strength, manufacturer, dosageForm } = medValue;
      medInfo.id = _id;
      medInfo.medName = name;
      medInfo.strength = strength;
      medInfo.manufacturer = manufacturer;
      medInfo.dosageForm = dosageForm;
      medInfo.quantity = quantity;
      medInfo.manufacturer = manufacturingDate;
      medInfo.expiryDate = expiryDate;
      medInfo.discount = discount;
      medicinDataSet.push(medInfo);
      // medicinDataSet.push(medicin);
    }

    res.json({
      message: "Data is recived",
      MedData: medicinDataSet,
    });
  } catch (error) {
    res.json({
      message: "SWW",
      error: `somethin went wrong ${error.message}`,
    });
  }
};

export default showMed;
