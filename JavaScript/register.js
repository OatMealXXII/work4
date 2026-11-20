function CheckPassword() {
  let password = document.getElementById("password").value;
  let confirmpassword = document.getElementById("confirmpassword").value;

  if (password !== "" && password === confirmpassword) {
    alert("ลงทะเบียนสำเร็จ");
    return true;
  } else {
    alert("กรุณาตรวจสอบข้อมูลและรหัสผ่านอีกครั้ง");
    return false;
  }
}
