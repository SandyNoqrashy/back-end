const path = require("path");
const fs2 = require("fs/promises");
const { v4 } = require("uuid");
const filePath = path.join(__dirname, "data.json");

const showOne= async(courseName)=>{
    try{
const data = await fs2.readFile(filePath, "utf-8");
const newData = JSON.parse(data);
const showCourse = newData.find((course) => course.courseName.toLowerCase() == courseName.toLowerCase());
if (showCourse) {
      console.log(showCourse);
    } else {
      console.log("Course not found");
    }
    }catch(e){
        console.log(e)
    }
}
module.exports=showOne