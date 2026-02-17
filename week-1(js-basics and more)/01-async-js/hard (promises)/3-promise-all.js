/*
 * Write 3 different functions that return promises that resolve after t1, t2, and t3 seconds respectively.
 * Write a function that uses the 3 functions to wait for all 3 promises to resolve using Promise.all,
 * Return a promise.all which return the time in milliseconds it takes to complete the entire operation.
 */

function wait1(t) {
    return new Promise((resolve, reject) => {
        setTimeout( ()=> {resolve("1")}, t * 1000)
    })
}

function wait2(t) {
    return new Promise((resolve, reject) => {
        setTimeout( ()=> {resolve("2")}, t *1000)
    })
}

function wait3(t) {
    return new Promise((resolve, reject) => {
        setTimeout( ()=> {resolve("3")}, t * 1000)
    })
}

function calculateTime(t1, t2, t3) {
    let oldtime = Date.now();
    return Promise.all([wait1(t1), wait2(t2),  wait3(t3)]).then(() => {
        let newtime = Date.now();
        return (newtime - oldtime);
        
      })

}


//console.log(calculateTime(1000, 2000, 3000));

module.exports = calculateTime;
