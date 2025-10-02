const city = require("./data.js");
const express = require("express");
const app = express();
const port = 3000;

app.get("/korea", (req, res) => {
  res.send("Hello Korea!");
});
app.get("/japan/:id", (req, res) => {
  const { id } = req.params;
  const result = !!city.japan[+id]
    ? `${city.japan[+id]}입니다.`
    : "그런 도시 없음";
  res.send(result);
});
app.get("/usa/:id", (req, rews) => {
  const { id } = req.params;
  const result = !!city.usa[+id] ? `${city.usa[+id]}입니다.` : "그런 도시 없음";
  res.send(result);
});
+app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
