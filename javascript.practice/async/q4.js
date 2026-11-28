function serverA() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Server A failed!");
            } else {
                resolve("Server A completed");
            }
        }, 2000);
    });
}

function serverB() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Server B failed!");
            } else {
                resolve("Server B completed");
            }
        }, 3000);
    });
}

let promiseA = serverA();
let promiseB = serverB();

Promise.all([promiseA, promiseB])
    .then(results => {
        console.log("Deployment completed for all servers");
        console.log(results);
    })
    .catch(error => {
        console.log("Deployment Error:", error);
    });

Promise.race([promiseA, promiseB])
    .then(result => {
        console.log("Fastest response:", result);
    })
    .catch(error => {
        console.log("Fastest response failed:", error);
    });