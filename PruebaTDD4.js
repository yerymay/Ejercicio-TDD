const suma = (...nums) => {
  if (nums.length === 0) return 0;
  let isValid = true;
  for (let i=0; i < nums.length && isValid; i++) {
    if(typeof nums[i] !== 'number') {
      isValid = false;
    }
  }
  if(!isValid) return null;
  let result = 0;
  for (let i=0; i < nums.length; i++) {
    result += nums[i];
  }
  return result;
};


let passedTests = 0;
let failedTests = 0;
let totalTests = 4;


//1
console.log(
    "Test 1: La función debe retornar null si algún parámetro no es numérico"
);

let testResult = suma("2", 2);

if (testResult === null) {
    console.log("Test 1: Success");
    passedTests++;
    
} else {
    console.log(
        `Test 1: Failed. Received  ${testResult} but expected null`
    );
    failedTests++;
}

//2

console.log(
    "Test 2: La función debe retornar 0 si no se pasó ningún parámetro"
);

let testResult2 = suma();

if (testResult2 === 0) {
    console.log("Test 2:  Success");
    passedTests++;
} else {
    console.log(
        `Test 2:  Failed. Received ${testResult2} but expected 0`
    );
    failedTests++;
}

//3 
console.log(
    "Test 3: La función debe poder realizar la suma correctamente"
);

let testResult3 = suma(1, 2);

if (testResult3 === 3) {
    console.log("Test 3:  Success");
    passedTests++;
} else {
    console.log(
        `Test 3:  Failed. Received ${testResult3} but expected 3`
    );
    failedTests++;
}

console.log(
    "Test 4: La función debe poder hacer la suma de cualquier cantidad de números"
);

let testResult4 = suma(1, 2, 3, 4, 5);

if (testResult4 === 15) {
    console.log("Test 4:  Success");
    passedTests++;
} else {
    console.log(
        `Test 4:  Failed. Received ${testResult4} but expected 15`
    );
    failedTests++;
}

console.log("----------------------------------");
console.log(" ✓ Passed Tests:", passedTests);
console.log(" X Failed Tests:", failedTests);
console.log(" Total Tests:", totalTests);