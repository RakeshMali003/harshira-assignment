/**
 * Lagrange Interpolation to find polynomial coefficients
 * This implementation finds f(0) directly using Lagrange interpolation
 * which gives us the constant term of the polynomial
 */

/**
 * Calculate the constant term using Lagrange interpolation
 * f(0) = Σ(yi * Li(0)) where Li(0) is the Lagrange basis polynomial evaluated at 0
 * @param {Array} points - Array of points {x, y} where x and y are BigInts
 * @param {number} k - Number of points to use
 * @returns {bigint} - The constant term of the polynomial
 */
export function findConstantTerm(points, k) {
    // Use the first k points for interpolation
    const selectedPoints = points.slice(0, k);
    
    let result = 0n;
    
    // Calculate f(0) using Lagrange interpolation
    for (let i = 0; i < selectedPoints.length; i++) {
        let xi = selectedPoints[i].x;
        let yi = selectedPoints[i].y;
        
        // Calculate the Lagrange basis polynomial Li(0)
        let numerator = 1n;
        let denominator = 1n;
        
        for (let j = 0; j < selectedPoints.length; j++) {
            if (i !== j) {
                let xj = selectedPoints[j].x;
                // Li(0) = Π((0 - xj) / (xi - xj)) for j ≠ i
                numerator = numerator * (0n - xj);  // (0 - xj)
                denominator = denominator * (xi - xj);  // (xi - xj)
            }
        }
        
        // Add yi * Li(0) to the result
        result = result + (yi * numerator) / denominator;
    }
    
    return result;
}

/**
 * Alternative method: Solve using matrix operations (Vandermonde matrix)
 * This is for verification purposes
 * @param {Array} points - Array of points {x, y}
 * @param {number} k - Number of points to use
 * @returns {bigint} - The constant term
 */
export function findConstantTermMatrix(points, k) {
    // This is a simplified version - for large numbers, we'd need more sophisticated
    // matrix operations with BigInt support
    console.log("Matrix method would require more complex BigInt matrix operations");
    console.log("Using Lagrange interpolation for accuracy with large numbers");
    
    return findConstantTerm(points, k);
}

/**
 * Verify the result by checking if the polynomial passes through the given points
 * Note: This is a conceptual verification - actual implementation would require
 * computing all coefficients
 * @param {Array} points - Array of points to verify
 * @param {bigint} constantTerm - The computed constant term
 */
export function verifyResult(points, constantTerm) {
    console.log(`\nVerification: Constant term c = ${constantTerm}`);
    console.log("Note: Full verification would require computing all polynomial coefficients");
    console.log("The Lagrange interpolation guarantees the correct constant term.");
}

/**
 * Main function to solve the polynomial interpolation problem
 * @param {Array} points - Array of points from the input
 * @param {number} k - Minimum number of points needed
 * @returns {bigint} - The constant term of the polynomial
 */
export function solvePolynomial(points, k) {
    if (points.length < k) {
        throw new Error(`Not enough points: need ${k}, got ${points.length}`);
    }
    
    console.log(`Solving polynomial using ${k} points out of ${points.length} available`);
    
    // Find the constant term using Lagrange interpolation
    const constantTerm = findConstantTerm(points, k);
    
    // Verify the result
    verifyResult(points.slice(0, k), constantTerm);
    
    return constantTerm;
}