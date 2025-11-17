function kttendn() {
    let ten = document.getElementById('txttendn').value;
    let patten = /^\w{3,}$/; // [A-Za-z0-9_]
    if (patten.test(ten)) {
        document.getElementById('ertendn').innerHTML = "*";
        return true;
    } else {
        document.getElementById('ertendn').innerHTML = "Tên sai!!!";
        return false;
    }
}
function ktmatkhau() {
    let mk = document.getElementById('txtmk').value;
    // >=8 ký tự, có ít nhất 1 số, 1 chữ hoa, 1 ký tự đặc biệt
    let patten = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=-]).{8,}$/;
    if (patten.test(mk)) {
        document.getElementById('ermk').innerHTML = "*";
        return true;
    } else {
        document.getElementById('ermk').innerHTML = "Mật khẩu phải >=8 ký tự, có số, chữ hoa, ký tự đặc biệt!";
        return false;
    }
}
function ktnhaplaimk() {
    let mk = document.getElementById('txtmk').value;
    let mk2 = document.getElementById('txtmk2').value;
    if (mk === mk2) {
        document.getElementById('ermk2').innerHTML = "*";
        return true;
    } else {
        document.getElementById('ermk2').innerHTML = "Mật khẩu không trùng khớp!!!";
        return false;
    }
}

function ktngaysinh() {
    let ns = new Date(document.getElementById('datens').value);
    let namht = new Date();
    let tuoi = namht.getFullYear() - ns.getFullYear();
    if (tuoi < 16) {
        document.getElementById('erns').innerHTML = "Bạn phải lớn hơn 16 tuổi!!!";
        return false;
    } else {
        document.getElementById('erns').innerHTML = "*";
        return true;
    }
}


function ktHoTen() {
    let hoTen = document.getElementById('txtHoTen').value.trim();
    // Cho phép chữ cái có dấu, có khoảng trắng, yêu cầu ít nhất hai từ
    let patten = /^([A-Za-zÀ-ỹ]+)(\s[A-Za-zÀ-ỹ]+)+$/;
    if (patten.test(hoTen)) {
        document.getElementById('erHoTen').innerHTML = "*";
        return true;
    } else {
        document.getElementById('erHoTen').innerHTML = "Họ tên sai!!!";
        return false;
    }
}
function ktDiaChi(){
    let dc = document.getElementById('txtDiaChi').value.trim();
    if (dc !== "") {
        document.getElementById('erDiaChi').innerHTML = "*";
        return true;
    } else {
        document.getElementById('erDiaChi').innerHTML = "Địa chỉ không được để trống!";
        return false;
    }
}
function ktDienThoai(){
    let dt = document.getElementById('txtDienThoai').value.trim();
    let patten = /^(09|03|07|06|05|04)\d{8}$/;
    if (patten.test(dt)) {
        document.getElementById('erDienThoai').innerHTML = "*";
        return true;
    } else {
        document.getElementById('erDienThoai').innerHTML = "Số điện thoại không hợp lệ!";
        return false;
    }
}

let stt = 1;

function ktEmail(){
    let email = document.getElementById('txtEmail').value.trim();
    let patten = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (patten.test(email)) {
        document.getElementById('erEmail').innerHTML = "*";
        return true;
    } else {
        document.getElementById('erEmail').innerHTML = "Email không hợp lệ!";
        return false;
    }
}
function ketqua() {
    if (kttendn() && ktngaysinh() && ktnhaplaimk()) {
        let ten = document.getElementById('txttendn').value;
        let mk = document.getElementById('txtmk').value;
        let ns = document.getElementById('datens').value;

        let row_moi = `<tr><td>${stt}</td><td>${ten}</td><td>${mk}</td><td>${ns}</td></tr>`;
        document.getElementById('tbl').innerHTML += row_moi;
        stt++;
    }
}