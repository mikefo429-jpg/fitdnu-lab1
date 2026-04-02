document.getElementById("btnTinh").onclick = function () {

    // Lấy dữ liệu
    var canNang = Number(document.getElementById("canNang").value);
    var chieuCao = Number(document.getElementById("chieuCao").value);

    var result = document.getElementById("result");

    // Kiểm tra hợp lệ
    if (isNaN(canNang) || isNaN(chieuCao) || canNang <= 0 || chieuCao <= 0) {
        result.innerText = "Vui lòng nhập số hợp lệ!";
        return;
    }

    // Tính BMI
    var bmi = canNang / (chieuCao * chieuCao);

    var phanLoai = "";

    // Phân loại
    if (bmi < 18.5) {
        phanLoai = "Gầy";
    } else if (bmi < 25) {
        phanLoai = "Bình thường";
    } else if (bmi < 30) {
        phanLoai = "Thừa cân";
    } else {
        phanLoai = "Béo phì";
    }

    // Hiển thị kết quả
    result.innerText = "BMI: " + bmi.toFixed(2) + " - " + phanLoai;
};