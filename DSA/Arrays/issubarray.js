function PrintSubArray(arr){
    for (let start=0; start < arr.length; start++)
    {
       
        for(let end =start; end < arr.length; end++)
        {
            //console.log(arr[end])
            let array = [];
            for(let k = start; k<= end; k++)
                array.push(arr[k])
            console.log(array)
        }
    }
}
PrintSubArray([-2,1,-3,4,-1])
// Output:
// [-2]
// [-2, 1]
// [-2, 1, -3]
// [-2, 1, -3, 4]
// [-2, 1, -3, 4, -1]

// start           End (see the pattern start and end will be same for the first iteration and then start will be 0 and end will be 1 and so on)
// 0                 0
// 0                 1
// 0                 2
// 0                 3
// 0                 4
// 1                 1
// 1                 2
// 1                 3
// 1                 4
// 2                 2
// 2                 3
// 2                 4
// 3                 3
// 3                 4
// 4                 4
