//함수(fuction)
function add(num1, num2) {
    return num1 + num2
}

//반환(return)
//1,2라는 인자값을 전달해서 add라는 함수를 호출
add(1, 2); 

//add라고 만 쓴 경우 add라는 함수 자체
//console.log(add); [function: add]
//let myFunction = add;

let result = 3;
console.log(result);

//반환과 출력이 다르다.


console.log(add(1, 2));

//반환이 먼저 되는 것이고 출력이 되는 것
//2가지 과정이 한 줄에 써 있어

//let result = add(1, 2);
//console.log(result);

//선언만 해 놓으면 아무 일도 안 일어나 호출을 해야 
//선언한 함수를 사용 매개 변수를 호출

console.log(add(1, 2, 3)); //3번째 매개변수는 무시됨

console.log(add);
//[function: add] 함수 자체가 출력됨

let myFunction = add; //함수 자체를 변수에 할당
console.log(myFunction);
//일급객체

//함수는 일급객체이다. (first-class object)
function wrapper(func) {
    const result = func(1, 2);
    console.log(result);
}

wrapper(add); //3
//함수를 매개변수로 전달할 수 있다. (higher-order function)

//add 함수를 myFunction 변수에 할당
myFunction = add; //함수 자체를 변수에 할당
console.log(myFunction(10, 20)); //30


// add 함수를 myFunction 변수에 할당 (add 함수를 참조)
// 우변에 있는 값을 좌변에 있는 값에 할당 =
// add라는 값 변수 할당
// const myFuction = add;
//let myFunction = add;
//myFunction(10. 20);

//print라는 새로운 함수 정의
function print(message){
    console.log(message);
}

const printResult = print("hello");
console.log(printResult);
