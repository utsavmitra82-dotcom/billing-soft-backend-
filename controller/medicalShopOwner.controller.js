import MedicalShopOwner from "../module/medicalShopOwner.module.js";
import jwt from "jsonwebtoken";
// Generate JWT
const generateToken = (ownerId) => {
  return jwt.sign(
    { ownerId },
    "your-secret-key",
    { expiresIn: "1d" }
  );
};

// Cookie configuration
const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000
};

// REGISTER
export const registerMedicalOwner = async (req, res) => {
  try {
    const {
      ownerName,
      ownerEmail,
      password,
      medicalShopName,
      ownerPhone,
      GSTIN
    } = req.body;

    const existingOwner = await MedicalShopOwner.findOne({
      ownerPhone 
    });

    if (existingOwner) {
      return res.status(409).json({
        success: false,
        message: "Phone number already registered"
      });
    }

    const owner = await MedicalShopOwner.create({
      ownerName,
      ownerEmail,
      password,
      medicalShopName,
      ownerPhone,
      GSTIN
    });

    const token = generateToken(owner._id);

    res.cookie("token", token, cookieOptions);

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      owner: {
        id: owner._id,
        ownerName: owner.ownerName,
        ownerEmail: owner.ownerEmail,
        medicalShopName: owner.medicalShopName,
        ownerPhone: owner.ownerPhone,
        GSTIN: owner.GSTIN
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
