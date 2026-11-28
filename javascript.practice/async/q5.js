function design(callback) {
    setTimeout(() => {
        console.log("Design completed");
        callback();
    }, 1000);
}

function build(callback) {
    setTimeout(() => {
        console.log("Build completed");
        callback();
    }, 1000);
}

function test(callback) {
    setTimeout(() => {
        console.log("Testing completed");
        callback();
    }, 1000);
}

function deploy(callback) {
    setTimeout(() => {
        console.log("Deployment completed");
        callback();
    }, 1000);
}

function celebrate() {
    setTimeout(() => {
        console.log("Celebration time!");
    }, 1000);
}

design(() => {
    build(() => {
        test(() => {
            deploy(() => {
                celebrate();
            });
        });
    });
});






function delay() {
    return new Promise(resolve => {
        setTimeout(resolve, 1000);
    });
}

async function runPipeline() {
    await delay();
    console.log("Design completed");

    await delay();
    console.log("Build completed");

    await delay();
    console.log("Testing completed");

    await delay();
    console.log("Deployment completed");

    await delay();
    console.log("Celebration time!");
}

runPipeline();