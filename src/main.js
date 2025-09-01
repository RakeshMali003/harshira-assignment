#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';

/**
 * Convert a number from any base to decimal
 */
function convertToDecimal(value, base) {
    const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
    let result = 0n;
    const bigBase = BigInt(base);
    
    for (let i = 0; i < value.length; i++) {
        const digit = digits.indexOf(value[i].toLowerCase());
        if (digit >= base) {
            throw new Error(`Invalid digit '${value[i]}' for base ${base}`);
        }
        result = result * bigBase + BigInt(digit);
    }
    
    return result;
}

/**
 * Calculate the constant term using Lagrange interpolation
 */
function findConstantTerm(points, k) {
    const selectedPoints = points.slice(0, k);
    let result = 0n;
    
    for (let i = 0; i < selectedPoints.length; i++) {
        let xi = selectedPoints[i].x;
        let yi = selectedPoints[i].y;
        
        let numerator = 1n;
        let denominator = 1n;
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                let xj = selectedPoints[j].x;
                numerator = numerator * (0n - xj);
                denominator = denominator * (xi - xj);
            }
        }
        
        result = result + (yi * numerator) / denominator;
    }
    
    return result;
}

/**
 * Main function
 */
async function main() {
    try {
        const args = process.argv.slice(2);
        
        if (args.length === 0) {
            console.log("Usage: node src/main.js <path-to-json-file>");
            console.log("Examples:");
            console.log("  node src/main.js data/testcase1.json");
            console.log("  node src/main.js data/testcase2.json");
            console.log("  npm run test1");
            console.log("  npm run test2");
            process.exit(1);
        }
        
        const jsonFilePath = args[0];
        console.log(`Reading input from: ${jsonFilePath}`);
        
        // Read JSON file
        const data = await fs.readFile(jsonFilePath, 'utf8');
        const inputData = JSON.parse(data);
        console.log("JSON data loaded successfully");
        
        const { n, k } = inputData.keys;
        const points = [];
        
        // Extract and convert all points
        for (let i = 1; i <= n; i++) {
            if (inputData[i.toString()]) {
                const base = parseInt(inputData[i.toString()].base);
                const value = inputData[i.toString()].value;
                const decimalValue = convertToDecimal(value, base);
                
                points.push({
                    x: BigInt(i),
                    y: decimalValue
                });
            }
        }
        
        console.log(`\nInput Analysis:`);
        console.log(`- Total roots provided (n): ${n}`);
        console.log(`- Minimum roots needed (k): ${k}`);
        console.log(`- Available points: ${points.length}`);
        
        if (points.length < k) {
            throw new Error(`Insufficient data: need ${k} points, but only ${points.length} available`);
        }
        
        // Display the converted points
        console.log(`\nConverted points (x, y):`);
        points.forEach((point, index) => {
            console.log(`  Point ${index + 1}: (${point.x}, ${point.y})`);
        });
        
        // Solve the polynomial interpolation problem
        console.log(`\nSolving polynomial interpolation...`);
        const constantTerm = findConstantTerm(points, k);
        
        // Display results
        console.log("=".repeat(60));
        console.log("POLYNOMIAL INTERPOLATION RESULTS");
        console.log("=".repeat(60));
        
        console.log(`\nUsing ${k} points for interpolation:`);
        points.slice(0, k).forEach((point, index) => {
            console.log(`  Point ${index + 1}: (${point.x}, ${point.y})`);
        });
        
        console.log(`\nConstant term (c) of the polynomial f(x) = ax² + bx + c:`);
        console.log(`c = ${constantTerm}`);
        
        console.log("\n" + "=".repeat(60));
        console.log(`\nFinal Answer: ${constantTerm}`);
        
    } catch (error) {
        console.error("Error:", error.message);
        process.exit(1);
    }
}

main();