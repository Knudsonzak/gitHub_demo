// Matrix2x2 Class Implementation
class Matrix2x2 {
    constructor(values = [0, 0, 0, 0]) {
        if (values.length !== 4) {
            throw new Error("Matrix2x2 requires exactly 4 values");
        }
        this.values = [...values]; // Create a copy of the array
    }

    // Get value at xth row and yth column (zero-based index)
    get(x, y) {
        if (x < 0 || x > 1 || y < 0 || y > 1) {
            throw new Error("Matrix indices must be 0 or 1");
        }
        // Convert 2D coordinates to linear array index
        // For 2x2 matrix: [0,0]=0, [0,1]=1, [1,0]=2, [1,1]=3
        return this.values[x * 2 + y];
    }

    // Set value at xth row and yth column
    set(x, y, value) {
        if (x < 0 || x > 1 || y < 0 || y > 1) {
            throw new Error("Matrix indices must be 0 or 1");
        }
        this.values[x * 2 + y] = value;
    }

    // Display matrix in readable format
    display() {
        console.log(`| ${this.get(0, 0).toFixed(2)} ${this.get(0, 1).toFixed(2)} |`);
        console.log(`| ${this.get(1, 0).toFixed(2)} ${this.get(1, 1).toFixed(2)} |`);
    }

    // Create a copy of the matrix
    copy() {
        return new Matrix2x2(this.values);
    }

    // Scalar multiplication
    scalarMultiply(scalar) {
        return new Matrix2x2(this.values.map(val => val * scalar));
    }

    // Matrix addition
    add(other) {
        if (!(other instanceof Matrix2x2)) {
            throw new Error("Can only add Matrix2x2 objects");
        }
        const result = [];
        for (let i = 0; i < 4; i++) {
            result[i] = this.values[i] + other.values[i];
        }
        return new Matrix2x2(result);
    }

    // Matrix subtraction
    subtract(other) {
        if (!(other instanceof Matrix2x2)) {
            throw new Error("Can only subtract Matrix2x2 objects");
        }
        const result = [];
        for (let i = 0; i < 4; i++) {
            result[i] = this.values[i] - other.values[i];
        }
        return new Matrix2x2(result);
    }

    // Calculate determinant
    determinant() {
        // For 2x2 matrix: det = ad - bc
        const a = this.get(0, 0);
        const b = this.get(0, 1);
        const c = this.get(1, 0);
        const d = this.get(1, 1);
        return a * d - b * c;
    }

    // Calculate inverse
    inverse() {
        const det = this.determinant();
        if (Math.abs(det) < 1e-10) {
            throw new Error("Matrix is not invertible (determinant is zero)");
        }
        
        // For 2x2 matrix: inverse = (1/det) * [[d, -b], [-c, a]]
        const a = this.get(0, 0);
        const b = this.get(0, 1);
        const c = this.get(1, 0);
        const d = this.get(1, 1);
        
        return new Matrix2x2([
            d / det,     -b / det,
            -c / det,    a / det
        ]);
    }

    // Matrix multiplication
    multiply(other) {
        if (!(other instanceof Matrix2x2)) {
            throw new Error("Can only multiply with Matrix2x2 objects");
        }
        
        // Matrix multiplication: C[i][j] = sum(A[i][k] * B[k][j])
        const result = new Array(4);
        
        // Calculate each element of the result matrix
        result[0] = this.get(0, 0) * other.get(0, 0) + this.get(0, 1) * other.get(1, 0); // [0,0]
        result[1] = this.get(0, 0) * other.get(0, 1) + this.get(0, 1) * other.get(1, 1); // [0,1]
        result[2] = this.get(1, 0) * other.get(0, 0) + this.get(1, 1) * other.get(1, 0); // [1,0]
        result[3] = this.get(1, 0) * other.get(0, 1) + this.get(1, 1) * other.get(1, 1); // [1,1]
        
        return new Matrix2x2(result);
    }

    // String representation
    toString() {
        return `Matrix2x2([${this.values.join(', ')}])`;
    }
}

// Matrix Manager Class to handle array of matrices
class MatrixManager {
    constructor() {
        this.matrices = [];
    }

    // Add a matrix to the array
    addMatrix(matrix) {
        if (!(matrix instanceof Matrix2x2)) {
            throw new Error("Can only add Matrix2x2 objects");
        }
        this.matrices.push(matrix);
        return this.matrices.length - 1; // Return index of added matrix
    }

    // Update a matrix at given index
    updateMatrix(index, newMatrix) {
        if (index < 0 || index >= this.matrices.length) {
            throw new Error("Invalid matrix index");
        }
        if (!(newMatrix instanceof Matrix2x2)) {
            throw new Error("Can only update with Matrix2x2 objects");
        }
        this.matrices[index] = newMatrix;
    }

    // Remove a matrix by index
    removeMatrix(index) {
        if (index < 0 || index >= this.matrices.length) {
            throw new Error("Invalid matrix index");
        }
        return this.matrices.splice(index, 1)[0];
    }

    // Get a matrix by index
    getMatrix(index) {
        if (index < 0 || index >= this.matrices.length) {
            throw new Error("Invalid matrix index");
        }
        return this.matrices[index];
    }

    // List all matrices
    listMatrices() {
        console.log("\n=== Matrix List ===");
        this.matrices.forEach((matrix, index) => {
            console.log(`Matrix ${index}:`);
            matrix.display();
            console.log("");
        });
    }

    // Get number of matrices
    count() {
        return this.matrices.length;
    }
}

// Interactive Menu System
const prompt = require('prompt-sync')();

// Interactive Menu Functions
function showMainMenu() {
    console.log("\n=== Matrix Calculator ===");
    console.log("1. View all matrices");
    console.log("2. Add new matrix");
    console.log("3. Update matrix");
    console.log("4. Remove matrix");
    console.log("5. Matrix operations");
    console.log("6. Exit");
    
    const choice = prompt("Select an option (1-6): ");
    return choice.trim();
}

function showOperationsMenu() {
    console.log("\n=== Matrix Operations ===");
    console.log("1. Scalar multiplication");
    console.log("2. Matrix addition");
    console.log("3. Matrix subtraction");
    console.log("4. Matrix multiplication");
    console.log("5. Calculate determinant");
    console.log("6. Calculate inverse");
    console.log("7. Back to main menu");
    
    const choice = prompt("Select operation (1-7): ");
    return choice.trim();
}

function getMatrixInput() {
    console.log("\nEnter matrix values (4 numbers):");
    const val1 = parseFloat(prompt("Value [0,0]: "));
    const val2 = parseFloat(prompt("Value [0,1]: "));
    const val3 = parseFloat(prompt("Value [1,0]: "));
    const val4 = parseFloat(prompt("Value [1,1]: "));
    
    return new Matrix2x2([val1, val2, val3, val4]);
}

function selectMatrix(promptText = "Select matrix index: ") {
    if (manager.count() === 0) {
        console.log("No matrices available!");
        return -1;
    }
    
    manager.listMatrices();
    const index = parseInt(prompt(promptText));
    
    if (index < 0 || index >= manager.count()) {
        console.log("Invalid matrix index!");
        return -1;
    }
    
    return index;
}

function handleAddMatrix() {
    try {
        console.log("\n=== Add New Matrix ===");
        const newMatrix = getMatrixInput();
        const index = manager.addMatrix(newMatrix);
        console.log(`\nMatrix added at index ${index}:`);
        newMatrix.display();
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function handleUpdateMatrix() {
    try {
        console.log("\n=== Update Matrix ===");
        const index = selectMatrix("Select matrix to update: ");
        if (index === -1) return;
        
        console.log("\nCurrent matrix:");
        manager.getMatrix(index).display();
        
        const newMatrix = getMatrixInput();
        manager.updateMatrix(index, newMatrix);
        console.log(`\nMatrix ${index} updated:`);
        newMatrix.display();
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function handleRemoveMatrix() {
    try {
        console.log("\n=== Remove Matrix ===");
        const index = selectMatrix("Select matrix to remove: ");
        if (index === -1) return;
        
        const removed = manager.removeMatrix(index);
        console.log("\nMatrix removed:");
        removed.display();
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function handleScalarMultiplication() {
    try {
        const index = selectMatrix("Select matrix for scalar multiplication: ");
        if (index === -1) return;
        
        const scalar = parseFloat(prompt("Enter scalar value: "));
        const matrix = manager.getMatrix(index);
        const result = matrix.scalarMultiply(scalar);
        
        console.log(`\nScalar multiplication (Matrix ${index} * ${scalar}):`);
        result.display();
        
        const save = prompt("Save result as new matrix? (y/n): ");
        if (save.toLowerCase() === 'y') {
            const newIndex = manager.addMatrix(result);
            console.log(`Result saved as Matrix ${newIndex}`);
        }
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function handleTwoMatrixOperation(operation, operationName, symbol) {
    try {
        const index1 = selectMatrix("Select first matrix: ");
        if (index1 === -1) return;
        
        const index2 = selectMatrix("Select second matrix: ");
        if (index2 === -1) return;
        
        const matrix1 = manager.getMatrix(index1);
        const matrix2 = manager.getMatrix(index2);
        const result = matrix1[operation](matrix2);
        
        console.log(`\n${operationName} (Matrix ${index1} ${symbol} Matrix ${index2}):`);
        result.display();
        
        const save = prompt("Save result as new matrix? (y/n): ");
        if (save.toLowerCase() === 'y') {
            const newIndex = manager.addMatrix(result);
            console.log(`Result saved as Matrix ${newIndex}`);
        }
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function handleDeterminant() {
    try {
        const index = selectMatrix("Select matrix for determinant: ");
        if (index === -1) return;
        
        const matrix = manager.getMatrix(index);
        const det = matrix.determinant();
        
        console.log(`\nDeterminant of Matrix ${index}: ${det}`);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function handleInverse() {
    try {
        const index = selectMatrix("Select matrix for inverse: ");
        if (index === -1) return;
        
        const matrix = manager.getMatrix(index);
        const inverse = matrix.inverse();
        
        console.log(`\nInverse of Matrix ${index}:`);
        inverse.display();
        
        const save = prompt("Save result as new matrix? (y/n): ");
        if (save.toLowerCase() === 'y') {
            const newIndex = manager.addMatrix(inverse);
            console.log(`Result saved as Matrix ${newIndex}`);
        }
    } catch (error) {
        console.log("Error:", error.message);
    }
}

function handleOperations() {
    while (true) {
        const choice = showOperationsMenu();
        
        switch (choice) {
            case '1':
                handleScalarMultiplication();
                break;
            case '2':
                handleTwoMatrixOperation('add', 'Matrix addition', '+');
                break;
            case '3':
                handleTwoMatrixOperation('subtract', 'Matrix subtraction', '-');
                break;
            case '4':
                handleTwoMatrixOperation('multiply', 'Matrix multiplication', '*');
                break;
            case '5':
                handleDeterminant();
                break;
            case '6':
                handleInverse();
                break;
            case '7':
                return;
            default:
                console.log("Invalid choice! Please try again.");
        }
    }
}

// Main program loop
function main() {    
    // Create some sample matrices
    const matrix1 = new Matrix2x2([1, 2, 3, 4]);
    const matrix2 = new Matrix2x2([5, 6, 7, 8]);
    const matrix3 = new Matrix2x2([2, 0, 0, 2]);
    
    manager.addMatrix(matrix1);
    manager.addMatrix(matrix2);
    manager.addMatrix(matrix3);
    
    manager.listMatrices();
    
    while (true) {
        const choice = showMainMenu();
        
        switch (choice) {
            case '1':
                console.log("\n=== All Matrices ===");
                if (manager.count() === 0) {
                    console.log("No matrices available.");
                } else {
                    manager.listMatrices();
                }
                break;
                
            case '2':
                handleAddMatrix();
                break;
                
            case '3':
                handleUpdateMatrix();
                break;
                
            case '4':
                handleRemoveMatrix();
                break;
                
            case '5':
                handleOperations();
                break;
                
            case '6':
                console.log("Thank you for using Matrix Calculator!");
                return;
                
            default:
                console.log("Invalid choice! Please try again.");
        }
    }
}


// Create matrix manager
const manager = new MatrixManager();

// Start the interactive program
main();
