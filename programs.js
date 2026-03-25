// Program to find odd or even Number

let n = 6;

if(n%2==0)
{
  console.log("This is even number")
}
else 
{
  console.log("This is Odd number")
}

// Program to print even Numbers from 1 to 10

// for(initialization;condition;increment/decrement)

for(let n=1;n<=10;n++)
{
  if(n%2==0)
  {
    console.log(n);  
  }
}

// Program to print odd Numbers from 1 to 10

for(let n=1;n<=10;n++)
{
  if(n%2==1)
  {
    console.log(n);  
  }
}

// or

for(let n=1;n<=10;n++)
{
  if(n%2!=0)
  {
    console.log(n);  
  }
}

// Program to check Grade Using a Mark

let mark = 33;

if(mark>=80)
{
  console.log("A grade")
}
else if (mark<80 && mark>=60)
{
  console.log("B grade")
}
else if (mark>=40 && mark<60)
{
  console.log("C grade")
}
else
{
  console.log("F grade")
}

// switch 

let day = 6;

switch(day) 
{
  case 1:
    console.log("Sunday");
    break;
  
  case 2:
    console.log("Monday");
    break;
  
  case 3:
    console.log("Tuesday");
    break;
    
  case 4:
    console.log("Wednesday");
    break;
  
  case 5:
    console.log("Thursday");
    break;
    
  case 6:
    console.log("Friday");
    break;
    
  case 7:
    console.log("Saturday");
    break;
    
  default:
    console.log("No such day Only Enter from 1 to 7");
}
