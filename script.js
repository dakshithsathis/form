const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const nameError = document.getElementById("nameerror");
const emailError = document.getElementById("emailerror");
const passwordError = document.getElementById("passworderror");


const registerBtn = document.getElementById("register-btn");

username.addEventListener('input' ,function(){
     if(username.value.trim()=== ""){
        nameError.textContent="Required Username !"
     }
     else{
        nameError.textContent="";
     }

       validateForm();
})

email.addEventListener('input' ,function(){
     if(email.value.trim()=== ""){
        emailError.textContent="Required email !"
     }

     else if(!email.value.includes('@')){
         emailError.textContent="Ivalid Email"
     }
     else{
        emailError.textContent="";
     }

       validateForm();
})



const passwordRules = document.getElementById("password-rules");
const lengthRule = document.getElementById("length-rule");
const capitalRule = document.getElementById("capital-rule");
const specialRule = document.getElementById("special-rule");


passwordRules.style.display = "none";


password.addEventListener("focus", function () {
    passwordRules.style.display = "block";
});
password.addEventListener("blur", function () {
    passwordRules.style.display = "none";
});

password.addEventListener("input", function () {

    let value = password.value;

    
    if (value.length >= 6) {
        lengthRule.style.display = "none";
    } else {
        lengthRule.style.display = "block";
    }

    
    if (/[A-Z]/.test(value)) {
        capitalRule.style.display = "none";
    } else {
        capitalRule.style.display = "block";
    }

    
    if (/[@#$%^&*!]/.test(value)) {
        specialRule.style.display = "none";
    } else {
        specialRule.style.display = "block";
    }

    if (
        value.length >= 6 &&
        /[A-Z]/.test(value) &&
        /[@#$%^&*!]/.test(value)
    ) {
        passwordRules.style.display = "none";
    }
    else {
    passwordRules.style.display = "block";
}

  validateForm();

});


function validateForm() {

    const isUsernameValid = username.value.trim() !== "";

    const isEmailValid =
        email.value.trim() !== "" &&
        email.value.includes("@");

    const isPasswordValid =
        password.value.length >= 6 &&
        /[A-Z]/.test(password.value) &&
        /[@#$%^&*!]/.test(password.value);

    if (
        isUsernameValid &&
        isEmailValid &&
        isPasswordValid
    ) {
        registerBtn.disabled = false;
    } else {
        registerBtn.disabled = true;
    }

}
const successMessage = document.getElementById("success-message");

registerBtn.addEventListener("click", function (event) {

    event.preventDefault();

    if (!registerBtn.disabled) {
        successMessage.textContent = "Registration Successful ✅";
    }

});



