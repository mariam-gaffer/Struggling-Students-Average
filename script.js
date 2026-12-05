// البيانات اللي هنبدأ بيها
let students = [
  { id: 1, avg: 42 },
  { id: 2, avg: 47 },
  { id: 3, avg: 35 },
  { id: 4, avg: 49 },
  { id: 5, avg: 80 }
];

let tableBody = document.getElementById("tableBody");
let resultBox = document.getElementById("resultBox");
let addBtn = document.getElementById("addBtn");

// دي الفانكشن اللي بتعرض كل حاجة
function show() {
  tableBody.innerHTML = "";
  resultBox.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    let one = students[i];

    // بنحط الطالب في الجدول
    tableBody.innerHTML = tableBody.innerHTML + "<tr><td>" + one.id + "</td><td>" + one.avg + "</td></tr>";

    // لو متعثر بنحسبله الرأفة
    if (one.avg >= 40 && one.avg <= 49) {
      let after = one.avg + 5;
      if (after > 50) {
        after = 50;
      }
      resultBox.innerHTML = resultBox.innerHTML + "الطالب " + one.id + " كان جايب " + one.avg + " وبعد الرأفة بقي " + after + "<br><br>";
    }
  }
}

// لما ندوس على الزرار
addBtn.onclick = function () {
  let id = document.getElementById("studentId").value;
  let avg = document.getElementById("studentAvg").value;

  if (id == "" || avg == "") {
    alert("اكتب رقم الطالب والمجموع الاول");
    return;
  }

  students.push({ id: id, avg: Number(avg) });
  show();

  document.getElementById("studentId").value = "";
  document.getElementById("studentAvg").value = "";
};

show();