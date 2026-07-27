function isAscending(arr) {
        // 5,12,12, 20, 35
        for(let i=0; i<arr.length; i++)
        {
            if(arr[i]> arr[i+1])
                return false;
        }
        return true;
}

console.log(isAscending([30,25,40,10]))