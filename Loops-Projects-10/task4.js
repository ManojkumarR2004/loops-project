let password = 1234;
do {
    console.log('Enter Your Password');
} while (false);
let enterPassword = 1234;
setTimeout(() => {
    if (enterPassword === password){
        console.log('Access Granted');
    } 
    else {
        console.log('Enter Correct Password');
    }
}, 5000);

