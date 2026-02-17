/*
 * Write a function that halts the JS thread (make it busy wait) for a given number of milliseconds.
 * During this time the thread should not be able to do anything else.
 * the function should return a promise just like before
 */

function sleep(milliseconds) {
    let p = new Promise((resolve, reject) => {
        let oldtime = Date.now();
        let sum = 0;
        for (let i = 0; i < 10000000000; i++) {
            sum += i;
            let newtime = Date.now();
            if (newtime - oldtime >= milliseconds) {
                break;
            }
        }
        resolve();
    })

    return p;
}

module.exports = sleep;
