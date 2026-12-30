// print this 
// * * * * *
// * * * * *
// * * * * *
// * * * * *
// * * * * *

let n = 4;

for(let i =0 ; i<n; i++){
    let row = " "
    for(j =0; j<n; j++){
        row = row + "* "
    }
    console.log(row)
}

// Pattern 2
// *
// * *
// * * *
// * * * *

for(let i =0; i<n; i++){
    let row = " ";
    for(j = 0 ; j<=i; j++){
        row = row + "* "
    }
    console.log(row)
}


// Pattern 3
/*
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5 
*/



// pattern 4
/*
1
2 2
3 3 3
4 4 4 4
5 5 5 5 5
*/


// pattern 5
/*
1 2 3 4 5
1 2 3 4
1 2 3
1 2
1
*/


// pattern 6
/*
- - - - *
- - - * *
- - * * *
- * * * *
* * * * *
*/



// anthor way to print pattern 6


//pattern 7
/*
|
| O
| O |
| O | O
| O | O | O
*/



console.log("pattern 8");

// pattern 8
/*
1 
0 1
0 1 0
1 0 1 0
1 0 1 0 1
*/
