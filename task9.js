let user = prompt("Username:");
let pass = prompt("Password: ");

if(user === "admin" && pass === "1234")
{
    alert("Login Succsessful");
    console.log("Login Successful");
}
else
{
    alert("Invalid Username of Password");
    console.log("Invalid Username of Password");
}