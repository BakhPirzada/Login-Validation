function login() {
    let a = document.getElementById("email").value;
    let b = document.getElementById("password").value;
  
    if (a == "" || b == "") {
      alert("Please fill all fields");
    }
    else if (a == "bakh@mail.com" && b == "12345678") {
      alert("Login Successful");
    }
    else {
      alert("Invalid Email or Password");
    }
  }
  