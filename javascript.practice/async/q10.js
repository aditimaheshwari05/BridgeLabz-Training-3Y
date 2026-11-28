function deliveryStep(message) {
    return new Promise((resolve, reject) => {
        let delay = Math.floor(Math.random() * 1000) + 1000;

        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Step failed: " + message);
            } else {
                resolve(message);
            }
        }, delay);
    });
}

async function runPipeline() {
    try {
        console.log("Start Pipeline");

        let step1 = await deliveryStep("Step 1: Order taken");
        console.log(step1);

        let step2 = await deliveryStep("Step 2: Food prepared");
        console.log(step2);

        let step3 = await deliveryStep("Step 3: Package ready");
        console.log(step3);

        let step4 = await deliveryStep("Step 4: Out for delivery");
        console.log(step4);

        let step5 = await deliveryStep("Delivery completed!");
        console.log(step5);

    } catch (error) {
        console.log("Pipeline failed!");
        console.log("Error:", error);
    }
}

runPipeline();