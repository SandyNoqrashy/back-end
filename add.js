const path = require("path");
const fs2 = require("fs/promises");
const { v4 } = require("uuid");
const filePath = path.join(__dirname, "data.json");

const addCourse = async (courseName, price) => {
  try {
    if (isNaN(price)) {
      return console.log("Price must be a number");
    }
    const data = await fs2.readFile(filePath, "utf-8");
    const newData = JSON.parse(data);
    const found = newData.some(
      (course) => course.courseName.toLowerCase() == courseName.toLowerCase(),
    );

    if (found) {
      console.log("Course already exists");
    } else {
      const id = v4();

      newData.push({
        id,
        courseName,
        price,
      });
      await fs2.writeFile(filePath, JSON.stringify(newData));
      console.log("Course added successfully")
    }
  } catch (e) {
    console.log(e);
  }
};
module.exports = addCourse;
