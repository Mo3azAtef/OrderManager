import fs from 'fs';
import chalk from 'chalk';

import { checkOrder } from "./printer.js";

const main = async () => {
    try {
        console.log(chalk.yellow("Checking your order..."));
        
        const { id, item, status } = await checkOrder();
        
        console.log(chalk.green("Done " + id + ": " + item + " - " + status));
    } catch (err) {
        console.log(chalk.red("Error: " + err.message));
    } finally {
        console.log(chalk.gray("System done."));
    }
};

main();

