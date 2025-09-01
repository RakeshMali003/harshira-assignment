/**
 * Convert a number from any base to decimal
 * @param {string} value - The value to convert
 * @param {number} base - The base of the input value
 * @returns {bigint} - The decimal value as BigInt for large numbers
 */
export function convertToDecimal(value, base) {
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
 * Read and parse JSON file
 * @param {string} filePath - Path to the JSON file
 * @returns {object} - Parsed JSON data
 */
export async function readJsonFile(filePath) {
    try {
        const fs = await import('fs/promises');
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading file ${filePath}:`, error.message);
        process.exit(1);
    }
}

/**
 * Parse input data and convert to decimal points
 * @param {object} data - JSON data from file
 * @returns {object} - Object containing points array and metadata
 */
export function parseInputData(data) {
    const { n, k } = data.keys;
    const points = [];
    
    // Extract and convert all points
    for (let i = 1; i <= n; i++) {
        if (data[i.toString()]) {
            const base = parseInt(data[i.toString()].base);
            const value = data[i.toString()].value;
            const decimalValue = convertToDecimal(value, base);
            
            points.push({
                x: BigInt(i),
                y: decimalValue
            });
        }
    }
    
    return { points, n, k };
}

/**
 * Display results in a formatted manner
 * @param {bigint} constantTerm - The constant term of the polynomial
 * @param {Array} points - Array of points used
 * @param {number} k - Minimum points needed
 */
export function displayResults(constantTerm, points, k) {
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
}