const { createClient } = require("@supabase/supabase-js");
const promptSync = require("prompt-sync");
const prompt = promptSync();

const URL = "https://rlqcfradjtttdbbxgecc.supabase.co";

const supabase = createClient(URL, KEY);

const menuSelect = async () => {
  console.log("start!");
  const { data } = await supabase.from("coffeemenu").select("*");
  console.table(data);
};

const menuInsert = async () => {
  console.log("start");
  const name = prompt("이름");
  const price = prompt("가격");
  const kcal = prompt("칼로리");
  const result = await supabase
    .from("coffeemenu")
    .insert({ name, price, kcal });
  console.table(result);
};
// menuInsert();
