
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let count = 0;

function showMenu() {
    console.log("\n===== COUNTER APP =====");
    console.log("Current Count:", count);
    console.log("\n1. Increment");
    console.log("2. Decrement");
    console.log("3. Reset");
    console.log("4. Exit");

    rl.question("\nEnter your choice: ", (choice) => {
        switch (choice) {
            case "1":
                count++;
                console.log("Counter incremented!");
                showMenu();
                break;

            case "2":
                count--;
                console.log("Counter decremented!");
                showMenu();
                break;

            case "3":
                count = 0;
                console.log("Counter reset to 0!");
                showMenu();
                break;

            case "4":
                console.log("Thank you for using Counter App!");
                rl.close();
                break;

            default:
                console.log("Invalid choice! Try again.");
                showMenu();
        }
    });
}

showMenu();
