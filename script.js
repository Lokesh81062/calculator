function calculate(){

let n1 = Number(document.getElementById("n1").value);

let n2 = Number(document.getElementById("n2").value);

let operator = document.getElementById("operator").value;

let result;

if(operator == "+")
{
    result = n1 + n2;
}

else if(operator == "-")
{
    result = n1 - n2;
}

else if(operator == "*")
{
    result = n1 * n2;
}

else if(operator == "/")
{
    result = n1 / n2;
}

else if(operator == "%")
{
    result = n1 % n2;
}

else if(operator == "**")
{
    result = n1 ** n2;
}

else if(operator == "//")
{
    result = Math.sqrt(n1);
}

else
{
    result = "Invalid Operator";
}

document.getElementById("result").innerHTML = "Result : " + result;

}