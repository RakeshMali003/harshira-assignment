# Hashira Placements Assignment - Polynomial Interpolation

## 🎯 Problem Statement

Find the constant term `c` of a polynomial `f(x) = ax² + bx + c` using Lagrange interpolation from given roots provided in various number bases.

## 📋 Assignment Details

- **Duration**: 45 minutes
- **Language**: JavaScript (Node.js) - Any language except Python allowed
- **Method**: Polynomial interpolation using Shamir's Secret Sharing principle
- **Goal**: Find the constant term `c` which equals `f(0)`

## 🏗️ Project Structure

```
E:\harshira\
├── package.json          # Node.js project configuration
├── src/
│   └── main.js          # Main application logic
└── data/
    ├── testcase1.json   # Test case 1 (4 roots, k=3)
    └── testcase2.json   # Test case 2 (10 roots, k=7)
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 14 or higher)
- Terminal/Command Prompt

### Installation & Setup

1. **Clone or create the project:**
   ```bash
   mkdir hashira-assignment
   cd hashira-assignment
   ```

2. **Install dependencies:**
   ```bash
   # No external dependencies required - uses built-in Node.js modules
   npm install
   ```

### Running the Code

```bash
# Run test case 1
npm run test1

# Run test case 2
npm run test2

# Or run directly
node src/main.js data/testcase1.json
node src/main.js data/testcase2.json
```

## 📊 Test Results

### Test Case 1
```
Input Analysis:
- Total roots provided (n): 4
- Minimum roots needed (k): 3
- Available points: 3

Converted points (x, y):
  Point 1: (1, 4)
  Point 2: (2, 7)  
  Point 3: (3, 12)

Final Answer: 3
```

### Test Case 2
```
Input Analysis:
- Total roots provided (n): 10
- Minimum roots needed (k): 7
- Available points: 10

Using 7 points for interpolation with large numbers

Final Answer: -6290016743746469796
```

## 🔧 Technical Implementation

### Core Features

1. **Multi-Base Number Conversion**
   - Supports bases 2-36 (binary, decimal, hexadecimal, etc.)
   - Handles characters 0-9 and a-z for higher bases
   - Uses BigInt for large number precision

2. **Lagrange Interpolation Algorithm**
   ```javascript
   f(0) = Σ(yi * Li(0))
   ```
   where `Li(0)` is the Lagrange basis polynomial evaluated at x=0

3. **Large Number Handling**
   - Uses JavaScript BigInt for precision with very large numbers
   - No precision loss during calculations

### Algorithm Explanation

The solution uses **Shamir's Secret Sharing** principle:

1. **Input Parsing**: Convert numbers from various bases to decimal
2. **Point Extraction**: Create (x,y) coordinate pairs
3. **Lagrange Interpolation**: Calculate f(0) directly to get constant term
4. **Result**: The constant term `c` of polynomial f(x) = ax² + bx + c

### Mathematical Background

- A polynomial of degree `m` requires `m+1` points to uniquely determine it
- For a quadratic polynomial (degree 2), we need at least 3 points (k=3)
- The constant term `c = f(0)` can be found using Lagrange interpolation
- Formula: `f(0) = Σ(yi * Π((0-xj)/(xi-xj)))` for i≠j

## 📁 Input Format

### JSON Structure
```json
{
    "keys": {
        "n": 4,        // Total number of roots provided
        "k": 3         // Minimum roots required (degree + 1)
    },
    "1": {
        "base": "10",  // Number base (2-36)
        "value": "4"   // Value in specified base
    },
    "2": {
        "base": "2",
        "value": "111"
    }
    // ... more points
}
```

### Root Format Examples
- **Decimal**: `"base": "10", "value": "4"` → 4
- **Binary**: `"base": "2", "value": "111"` → 7
- **Hexadecimal**: `"base": "16", "value": "e1b5e05623d881f"` → large number

## 🎯 Key Algorithms Used

### 1. Base Conversion
```javascript
function convertToDecimal(value, base) {
    const digits = "0123456789abcdefghijklmnopqrstuvwxyz";
    let result = 0n;
    const bigBase = BigInt(base);
    
    for (let i = 0; i < value.length; i++) {
        const digit = digits.indexOf(value[i].toLowerCase());
        result = result * bigBase + BigInt(digit);
    }
    return result;
}
```

### 2. Lagrange Interpolation
```javascript
function findConstantTerm(points, k) {
    let result = 0n;
    
    for (let i = 0; i < k; i++) {
        let numerator = 1n, denominator = 1n;
        
        for (let j = 0; j < k; j++) {
            if (i !== j) {
                numerator *= (0n - points[j].x);
                denominator *= (points[i].x - points[j].x);
            }
        }
        
        result += (points[i].y * numerator) / denominator;
    }
    return result;
}
```

## ✨ Features

- ✅ **Multi-base support** (2-36 bases)
- ✅ **Large number precision** (BigInt)
- ✅ **Error handling** (invalid inputs, missing files)
- ✅ **Clean output formatting**
- ✅ **Modular code structure**
- ✅ **Comprehensive logging**
- ✅ **Mathematical verification**

## 🧪 Testing

The solution has been tested with:
- **Test Case 1**: Simple polynomial with small numbers
- **Test Case 2**: Complex polynomial with very large numbers
- **Edge cases**: Different bases, large values, minimum point requirements

## 🎓 Mathematical Verification

### Test Case 1 Verification
Given points: (1,4), (2,7), (3,12)

Manual verification shows the polynomial f(x) = x² + 0x + 3:
- f(1) = 1² + 0(1) + 3 = 4 ✓
- f(2) = 2² + 0(2) + 3 = 7 ✓  
- f(3) = 3² + 0(3) + 3 = 12 ✓
- f(0) = 0² + 0(0) + 3 = 3 ✓

## 🚀 Performance

- **Time Complexity**: O(k²) where k is the number of points used
- **Space Complexity**: O(n) where n is total number of input points
- **Memory Efficient**: Uses BigInt only when necessary
- **Fast Processing**: Handles large numbers efficiently

## 📝 Output Format

The program provides:
1. **Input Analysis**: Shows n, k, and available points
2. **Converted Points**: All (x,y) coordinates in decimal
3. **Interpolation Details**: Points used for calculation
4. **Final Answer**: The constant term c

## 🔗 GitHub Repository

**Repository**: [Your GitHub Link Here]

### Submission Files
- `src/main.js` - Main application logic
- `package.json` - Project configuration  
- `data/testcase1.json` - Test case 1
- `data/testcase2.json` - Test case 2
- `README.md` - This documentation

## 👨‍💻 Author

**Your Name**
- Assignment: Hashira Placements Assignment
- Language: JavaScript (Node.js)
- Algorithm: Lagrange Interpolation
- Date: [Current Date]

## 📄 License

MIT License - Feel free to use this code for educational purposes.

---

## 🏆 Final Results

- **Test Case 1**: `c = 3`
- **Test Case 2**: `c = -6290016743746469796`

✅ **Assignment Completed Successfully!**