function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let apiFailure = Math.random() < 0.5;

            if (apiFailure) {
                reject("API request failed!");
            } else {
                let bugs = [
                    "UI glitch",
                    "API timeout",
                    "Login failure"
                ];

                resolve(bugs);
            }
        }, 1000);
    });
}

getBugs()
    .then(bugs => {
        console.log("Bug List:");
        console.table(bugs);
    })
    .catch(error => {
        console.log("Error:", error);
    });