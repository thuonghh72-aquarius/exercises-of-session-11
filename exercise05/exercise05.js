let canNang = Number(prompt("Nhập cân nặng của bạn (kg):"));
let chieuCao = Number(prompt("Nhập chiều cao của bạn (m):"));
let chiSoBMI = canNang / (chieuCao * chieuCao);
if (chiSoBMI < 18.5) {
  alert("Cân nặng thấp (gầy)");
} else if (chiSoBMI < 25) {
  alert("Bình thường");
} else if (chiSoBMI < 30) {
  alert("Tiền béo phì");
} else if (chiSoBMI < 35) {
  alert("Béo phì độ I");
} else if (chiSoBMI < 40) {
  alert("Béo phì độ II");
} else {
  alert("Béo phì độ III");
}