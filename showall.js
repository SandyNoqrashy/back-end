const path = require("path");
const fs2 = require("fs/promises");
const { v4 } = require("uuid");
const filePath = path.join(__dirname, "data.json");

const showAll = async () => {
  try {
    const data = await fs2.readFile(filePath, "utf-8");
    const newData = JSON.parse(data);
    if (newData.length == 0) {
      console.log(" No courses found.");
    } else {
    console.log(newData)
    }
  } catch (e) {
    console.log(e);
  }
};
module.exports=showAll