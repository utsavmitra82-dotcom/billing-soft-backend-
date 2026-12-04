import Medicine from "../module/medinfo.model.js";
import Inventory from "../module/inventory.model.js";
import MedicalShopOwner from "../module/medicalShopOwner.module.js";
// create,update inventory
const checkInventory = async (
  ownerID,
  medicineId,
  manufacturingDate,
  expiryDate,
  discount,
  quantity,
) => {
  try {
    const inventory = await Inventory.findOne({
      ownerId: ownerID,
      medicineId: medicineId,
    });

    console.log(ownerID, medicineId, manufacturingDate, expiryDate, discount, quantity);
    // Medicine not found in inventory
    if (!inventory) {
      await Inventory.create({
        ownerId: ownerID,
        medicineId: medicineId,
        manufacturingDate: manufacturingDate,
        expiryDate: expiryDate,
        quantity: quantity,
        discount: discount,
      });
    } else {
      if (
        manufacturingDate === manufacturingDate &&
        expiryDate === expiryDate &&
        discount === discount &&
        quantity > 0
      ) {
        inventory.quantity += Number(quantity);
        await inventory.save();
      } else if (quantity <= 0) {
        return {
          success: false,
          message: "Medicine quantity must be greater than 0",
        };
      } else {
        await Inventory.create({
          owner: ownerID,
          medicine: medicineId,
          quantity: Number(quantity),
          manufacturingDate: manufacturingDate,
          expiryDate: expiryDate,
          discount: Number(discount),
        });
      }
    }
  } catch (error) {
    console.log(error.message);
  }
};

export const createMedicine = async (req, res) => {
  try {
    const {
      name,
      manufacturer,
      strength,
      dosageForm,
      manufacturingDate,
      expiryDate,
      discount,
      quantity,
    } = req.body; // Use the request body data

    // Validate required fields
    if (
      !name ||
      !manufacturer ||
      !strength ||
      !dosageForm ||
      !manufacturingDate ||
      !expiryDate ||
      !discount ||
      !quantity
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Normalize values
    const medicineData = {
      name: name.trim().toLowerCase(),
      manufacturer: manufacturer.trim().toLowerCase(),
      strength: strength.trim().toLowerCase(),
      dosageForm: dosageForm.trim().toLowerCase(),
    };

    // Database verification
    const existingMedicine = await Medicine.findOne({
      $and: [
        { name: medicineData.name },
        { manufacturer: medicineData.manufacturer },
        { strength: medicineData.strength },
        { dosageForm: medicineData.dosageForm },
      ],
    });

    console.log(existingMedicine);
    const owner = await MedicalShopOwner.findOne({ ownerName: "Angad Sharma" });
    // // medicinID , mf , st , ds
    // // If all four fields match
    if (existingMedicine) {
      //return console.log("hello");
      const { _id } = existingMedicine;
      console.log("data is saved in database", _id);
      return checkInventory(owner._id, _id, manufacturingDate, expiryDate, discount, quantity);
    }

    console.log("this is my data");

    // // Create new medicine
    const medID = await Medicine.create(medicineData);
    // // create new Inventory
    checkInventory(owner._id, medID, manufacturingDate, expiryDate, discount, quantity);

    return res.status(201).json({
      success: true,
      message: "Medicine created successfully",
    });
  } catch (error) {
    console.log(error.message);
  }
};

export default createMedicine;
