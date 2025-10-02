const menu = require("./data.js");
const coffeemenu = require("./data.js");
const express = require("express");
const app = express();
app.use(express.json()); // JSON 형식 읽는 로직 추가
app.use(express.urlencoded({ extended: true })); // HTML from 방식 읽기 허락
const port = 3000;
// 데이터 조회
app.get("/icecream/:id", (req, res) => {
  const { id } = req.params;
  res.json(menu[+id - 1] || { error: "그런 아이스크림 없습니다" });
});
app.get("/coffee/:id", (req, res) => {
  const { id } = req.params;
  const { size, syrup } = req.query;
  if (!["m", "l"].includes(size)) {
    return res.json({ error: "잘못된 size입니다." });
  }
  if (0 > syrup || 3 < syrup || isNaN(syrup)) {
    return res.json({ error: "syrup은 0  ~ 3까지 가능합니다." });
  }
  const coffeeObj = coffeemenu[+id - 1];
  if (!coffeeObj) {
    return res.json({ error: "없는 커피 리스트입니다." });
  }
  const addPrice = size == "l" ? 1000 : 0;
  coffeeObj.price = +coffeeObj.price + addPrice;
  coffeeObj.kcal = coffeeObj.kcal + 50 * +syrup;
  res.json(coffeeObj);
});

//데이터 생성
app.post("/coffee", (req, res) => {
  const { name, price, kcal } = req.body;
  if (!!name || !price || !kcal) {
    return res.json({ error: "name/price/kacl가 안 맞잖아 " });
  }
  coffeemenu.push({ name, price, kcal });
  res.json({ message: "야르" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
