function signin(){
    let email= document.getElementById("email").value;
    let password= document.getElementById("password").value;
    let error=document.getElementById("error");

    if(email ==="Ratmond" && password==="2assdropw13"){
        alert("sign in successfull")
        window.locationhref="dashboard.html";
    }else{
        error.textcontent="invalid username or password"
    }



}