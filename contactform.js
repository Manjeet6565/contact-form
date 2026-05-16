const fname= document.getElementById("fname");
const lname= document.getElementById("lname");
const email= document.getElementById("email");
const phone= document.getElementById("phone");
const subject= document.getElementById("subject");
const message= document.getElementById("message");
const myForm= document.getElementById("formData")
const display_message= document.getElementById("display-message");
const error= document.getElementById("error");
const btn= document.getElementById("submitBtn");
btn.disabled= true;

const checkInputs=()=>{
  if (fname.value.trim() !=="" && lname.value.trim() !=="" && email.value.trim() !=="" && phone.value.trim() !=="" && subject.value.trim() !=="" && message.value.trim() !=="") {
    btn.disabled= false;
    
  }else{
    btn.disabled= true;
  }
   console.log( {fname: fname.value, lname: lname.value, phone: phone.value, email: email.value});
}


 fname.addEventListener("input",checkInputs);
  lname.addEventListener("input", checkInputs);
  email.addEventListener("input", checkInputs);
  phone.addEventListener("input", checkInputs);
  subject.addEventListener("input", checkInputs);
  message.addEventListener("input", checkInputs);

const showData=(event)=>{
  // form ko auto refersh hone se bachane ke liye 
  event.preventDefault();

  error.innerHTML = "";
  display_message.innerHTML = "";


  // validation prossecess
  if (fname.value.trim() =="" || lname.value.trim() =="") {
    error.innerHTML= "please write your name";
    error.style.color= "pink";
    return;
  }

  if (email.value.trim() =="") {
    error.innerHTML="please add the valid email address";
    error.style.color="orange";
    return;

  }
  if (isNaN(phone.value.trim()) || phone.value.trim().length !==10) {
    error.innerHTML= "please enter the valid phone number";
    error.style.color= "red"
    return;

    
  }
  if (subject.value.trim( )=="" || subject.value.trim().length >50) {
    error.innerHTML="subject is required and maximum length is 50";
    error.style.color="green";
    return;

  }
  
  if (message.value.trim() =="" || message.value.trim().length >1000) {
    error.innerHTML= "please werite the message";
    error.style.color= "yellow";
    return;

  }


  //  1 success logic (only runs validation passess)
  
  display_message.innerHTML= "successfly submitted meessage, " + fname.value;
  display_message.style.color= "blue"

  
  myForm.reset();
  btn.disabled=true; // Reset ke baad button phir se disable

  // 2. AUTO-HIDE LOGIC (3 Seconds ka timer)
  setTimeout(()=> {
    // 3 seconds baad ye andar wala code chalega
    display_message.innerHTML= "";
    console.log("success message autuomatically hiden");
    
  },3000)

}

myForm.addEventListener("submit", showData);
