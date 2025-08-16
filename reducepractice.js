let arr = [1,2,3,4,5,6]
let store= arr.reduce(function(acm,val){
    return acm+val
},0)
console.log(store)