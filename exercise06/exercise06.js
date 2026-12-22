let a = Number(prompt("Mời bạn nhập vào số a:"));
let b = Number(prompt("Mời bạn nhập vào số b:"));
let phepTinh = prompt("Mời bạn nhập vào phép tính (+, -, *, /):");
let ketQua;
switch (phepTinh) {
  case "+":
    ketQua = a + b;
    break;
  case "-":
    ketQua = a - b;
    break;
  case "*":
    ketQua = a * b;
    break;
  case "/":
    ketQua = a / b;
    break;
  default:
    ketQua = "Phép tính không hợp lệ";
}
alert("Kết quả của phép tính trên: a " + phepTinh + " b = " + ketQua);
