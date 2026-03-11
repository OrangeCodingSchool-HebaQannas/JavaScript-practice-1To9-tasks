let age = Number(prompt("Please enter your age: "));

if (age < 18)
{
    alert("Your Category is Child");
    console.log("Your Category is Child");
}

else if (age >=13 && age <=19)
{
    alert("Your Category is Teenager");
    console.log("Your Category is Teenager");
}
else if(age >=20 && age <=59)
{
    alert("Your Category is Adult");
    console.log("Your Category is Adult");
}

else
{
    alert("Your Category is Senior");
    console.log("Your Category is Senior");
}