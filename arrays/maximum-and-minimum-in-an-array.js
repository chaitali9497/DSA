//https://www.geeksforgeeks.org/dsa/maximum-and-minimum-in-an-array/

// Given an array of integers arr[], the task is to find the maximum and minimum elements in the array using the minimum number of comparisons.

// Examples:
// Input: arr[] = [3, 5, 4, 1, 9]
// Output: [1, 9]
// Explanation: The minimum element is 1, and the maximum element is 9.

// Input: arr[] = [22, 14, 8, 17, 35, 3]
// Output: [3, 35] 
// Explanation: The minimum element is 3, and the maximum element is 35.

function findMinMax(arr) {
    let mini = Number.MAX_SAFE_INTEGER;
    let maxi = Number.MIN_SAFE_INTEGER;
    
    // Find minimum and maximum
    for (let num of arr) { 
        if (num < mini) mini = num;
        if (num > maxi) maxi = num;
    }
    
    console.log(`${mini} ${maxi}`);
}

const arr = [3, 5, 4, 1, 9];
findMinMax(arr);