use("hoppinDB");

// db.getCollection("users").find().pretty();

// db.users.find()


db.menu.updateOne(
  { menuDescription: "adverstiment" },
  { $set: { menuDescription: "ad" } },
);
