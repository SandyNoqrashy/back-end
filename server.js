const addCourse = require("./add");
const delCourse = require("./del");
const editCourse = require("./edit");
const showAll = require("./showall");
const showOne = require("./showOne");
const [, , op, courseName, price] = process.argv;

  switch (op) {
    case "add":
     addCourse(courseName, price);
      break;
    case "del":
     delCourse(courseName);
      break;
    case "edit":
     editCourse(courseName, price);
      break;
    case "showAll":
     showAll();
      break;
    case "showOne":
     showOne(courseName);
      break;
    default:
      console.log("Please provide a valid action");
  }

