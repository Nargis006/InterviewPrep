// Incremental Computation 

function getHighestSumOfSubArray(InputArray){
    let maxSum =0;
    for(let start=0; start< InputArray.length; start++){
        let currentSum = 0;
        for(let end = start; end < InputArray.length; end++){
            currentSum = currentSum + InputArray[end]
            console.log(currentSum)
            if(maxSum < currentSum)
                maxSum = currentSum;
        }
    }
    console.log(`Maximum sum of sub array is ${maxSum}` )
}

getHighestSumOfSubArray([1,-2,3,-4]) 