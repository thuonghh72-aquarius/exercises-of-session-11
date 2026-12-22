let nam = Number(prompt("Nhập vào năm muốn kiểm tra:"));
if (nam % 400 === 0 || (nam % 4 === 0 && nam % 100 !== 0)){console.log(nam +" là năm nhuần");} else {console.log(nam + "không phải năm nhuần ");}
