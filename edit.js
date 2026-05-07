const path = require("path");
const fs2 = require("fs/promises");
const { v4 } = require("uuid");
const filePath = path.join(__dirname, "data.json");

const editCourse = async (courseName, price) => {
  try {
    const data = await fs2.readFile(filePath, "utf-8");
    const newData = JSON.parse(data);

    const found = newData.some(
      (course) => course.courseName.toLowerCase() == courseName.toLowerCase(),
    );

    if (!found) {
      console.log("Course not found");
    } else {
      const editData = newData.map((course) =>
        course.courseName == courseName ? { ...course, price } : course,
      );
        await fs2.writeFile(filePath, JSON.stringify(editData));
      console.log("Course updated successfully")
    }
  } catch (e) {
    console.log(e);
  }
};
module.exports = editCourse;
