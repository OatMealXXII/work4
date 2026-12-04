const db = [
  { user: "ann", pass: "111" },
  { user: "bob", pass: "222" },
];

function findUser(username) {
  for (let i = 0; i < db.length; i++) {
    //   for (let i = 0; i <= db.length; i++) ผิดตรงที่ i <= db.length เพราะมันจะทำให้เกิด error เนื่องจาก index ของ array จะเริ่มจาก 0 ถึง length-1 ดังนั้นควรใช้ i < db.length
    if (db[i].user === username) return db[i];
  }
  return null;
}
