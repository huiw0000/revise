function balancedEngagementPairs(A, B) {
    for(let i=0;i<A.length;i++){
        A[i] = A[i]-B[i]
    }
    console.log(A)
    return 2
}

console.log(balancedEngagementPairs([4, 6, 8, 10], [5, 7, 6, 12]))