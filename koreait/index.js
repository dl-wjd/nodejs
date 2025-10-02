const express = require("express");
const app = express();
const port = 3000;
const { students, courses } = require("./data.js");
const {
  makeresponseError,
  makeresponseGetOK,
  makeresponsePostOK,
} = require("./format.js");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/course", (req, res) => {
  res.json(makeresponseGetOK(courses));
});

app.get("/students", (req, res) => {
  res.json(makeresponseGetOK(students));
});

app.post("/students", (req, res) => {
  const { name, age, course } = req.body;
  if (!name) {
    return res.json(makeresponseError(`이름이 빈 문자 입니다.`));
  }
  if (isNaN(age) || age < 0) {
    return res.json(makeresponseError(`나이가 유효하지 않습니다.`));
  }
  if (!courses.includes(course)) {
    return res.json(makeresponseError(`그런 수업 없습니다.`));
  }
  students.push({ name, age, courses: [course] });
  res.json(makeresponsePostOK(`정상적으로 ${name}학생 등록 되었습니다.`));
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
