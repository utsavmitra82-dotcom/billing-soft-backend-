import createMedicine from "../controller/pushMed.contoller.js";

const findvalue = async () => {
  const user = {
    body: {
      name: "new jhandu bum",
      manufacturer: "650mg",
      strength: "abc pharma",
      dosageForm: "Tablet",
      manufacturingDate: new Date("2015-10-09T18:30:00.000Z"),
      expiryDate: new Date("2023-09-08T18:30:00.000Z"),
      discount: "20",
      quantity: "15",
    },
  };
  createMedicine(user);
};

export { findvalue };
