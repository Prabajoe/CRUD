var useredit=null

    function submit(event) {

      event.preventDefault()


      var getname = document.getElementById("name").value
      var getage = document.getElementById("age").value
      var getemail = document.getElementById("email").value
      var getphone = document.getElementById("phone").value



      var nameerror = document.getElementById("name-valid")
      var ageerror = document.getElementById("age-valid")
      var emailerror = document.getElementById("email-valid")
      var phoneerror = document.getElementById("phone-valid")



      nameerror.innerHTML = "";
      ageerror.innerHTML = "";
      emailerror.innerHTML = "";
      phoneerror.innerHTML = "";



      isvalid = true;



      let namereg = /[a-zA-Z]/;
      let agereg = /^[0-9]{1,3}$/;
      let emailreg = /^[a-z0-9]+@[a-z]+\.(com)$/;
      let phonereg = /^[6-9][0-9]{9}$/;



      if (getname === "") {
        nameerror.innerHTML = "please enter the name"
        isvalid = false
      }
      else if (!namereg.test(getname)) {
        nameerror.innerHTML = "Enter the valid name"
        isvalid = false
      }
      if (getage === "") {
        ageerror.innerHTML = "please enter the age"
        isvalid = false
      }
      else if (!agereg.test(getage)) {
        ageerror.innerHTML = "please Enter the valid age"
        isvalid = false
      }
      if (getemail === "") {
        emailerror.innerHTML = "please enter the email"
        isvalid = false
      }
      else if (!emailreg.test(getemail)) {
        emailerror.innerHTML = "please Enter the valid email"
        isvalid = false
      }
      if (getphone === "") {
        phoneerror.innerHTML = "please enter the phone number"
        isvalid = false
      }
      else if (!phonereg.test(getphone)) {
        phoneerror.innerHTML = "Enter the valid 10-digit phone number"
        isvalid = false
      }
      if (isvalid === false) {
        return false;
      }
      else if (isvalid === true) {
        alert("form submitted successfully");
      }

     


      var user = JSON.parse(localStorage.getItem("userid"))||[];


      
      let information = {
        Name: getname,
        Age: getage,
        Email: getemail,
        Phone: getphone
      }

      console.log(information);


       if(useredit !==null){
        user[useredit]=information;
        useredit=null
        alert("user update successfully")
      }else{
        user.push(information)
      }

      localStorage.setItem("userid", JSON.stringify(user)) ||[];
    
       document.getElementById("name").value = "";
      document.getElementById("age").value = "";
      document.getElementById("email").value = "";
      document.getElementById("phone").value = "";


     




      displayvalue()

    }

    function displayvalue() {

      var alluser = JSON.parse(localStorage.getItem("userid")) ||[];

      console.log(alluser);


      getvalue = ""


      alluser.forEach((client,info) => {

        getvalue = getvalue + `<tr>
             <td style="padding:20px">${info+1}</td>
            <td style="padding:20px">${client.Name}</td>
             <td style="padding:20px">${client.Age}</td>
              <td style="padding:20px">${client.Email}</td>
               <td style="padding:20px">${client.Phone}</td>
                <td style="padding:20px"><button type="button" style="border=0"onclick="userupdate(${info})"><i class="fas fa-edit" style="color:red"></i></button></td>
               <td style="padding:20px"><button type="button" style="border=0"onclick="userdelete(${info})"><i class="fa-solid fa-trash" style="color:red"></i></button></td>
            
               </tr>`

      });


      document.getElementById("gettable").innerHTML = getvalue



    }
    function userupdate(info){
   

      let updateuser=JSON.parse(localStorage.getItem("userid")) ||[];

      let user=updateuser[info]


      document.getElementById("name").value=user.Name
       document.getElementById("age").value=user.Age
        document.getElementById("email").value=user.Email
         document.getElementById("phone").value=user.Phone

         useredit=info

          let modal = new bootstrap.Modal(document.getElementById("myModal"));
  modal.show();

 displayvalue()


    }

    function userdelete(info){
         var userinfo=JSON.parse(localStorage.getItem("userid")) ||[];
         
         userinfo.splice(info,1)

         localStorage.setItem("userid",JSON.stringify(userinfo)) ||[];

         displayvalue()



    }

    window.onload = displayvalue;


