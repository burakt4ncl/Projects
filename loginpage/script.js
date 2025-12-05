var users = [{Username:"admin",Password:"admin"},{Username:"admin2",Password:"admi2"},{Username:"adm2in",Password:"ad3min"}] ;


var usernameinput;
var passwordinput;

var x;

function check () {

    usernameinput = document.getElementById("Username").value;
    passwordinput = document.getElementById("Password").value;

    for (x of users) {

        if((x.Username === usernameinput) && (x.Password === passwordinput)){
            return true;
        }
        else{
            return false;
        }
    }



}


function enter () {
    check();

    if(check()){
        window.open("users.html","_self");
    }
    else{
        alert("Wrong username or password .Try again");
        document.getElementById("Username").value = "" ;
        document.getElementById("Password").value = "" ;
    }
}