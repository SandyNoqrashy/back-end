const path = require("path");
const fs2 = require("fs/promises");
const { v4 } = require("uuid");
const filePath = path.join(__dirname, "data.json");

const delCourse = async (courseName) => {
  try {
    const data = await fs2.readFile(filePath, "utf-8");
    const newData = JSON.parse(data);
    const delData = newData.filter(
      (course) => course.courseName.toLowerCase() !== courseName.toLowerCase(),
    );

    const found = newData.some(
      (course) => course.courseName.toLowerCase() == courseName.toLowerCase(),
    );

    if (found) {
      const delData = newData.filter(
        (course) =>
          course.courseName.toLowerCase() !== courseName.toLowerCase(),
      );

      await fs2.writeFile(filePath, JSON.stringify(delData));

      console.log("Course deleted successfully");
    } else {
      console.log("Course not found");
    }
  } catch (e) {
    console.log(e);
  }
};
module.exports = delCourse;
