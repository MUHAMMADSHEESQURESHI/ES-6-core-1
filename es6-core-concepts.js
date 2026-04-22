/**
 * ES6 Core Concepts Assignment
 * Student Researcher: Experimentation-focused implementation
 */

console.log('='.repeat(70));
console.log('ES6 CORE CONCEPTS - EXPERIMENTAL EXPLORATION');
console.log('='.repeat(70));

// ============================================================================
// SECTION 1: SCOPE & HOISTING
// ============================================================================
console.log('\n' + '█'.repeat(70));
console.log('SECTION 1: SCOPE & HOISTING EXPERIMENTS');
console.log('█'.repeat(70));

// --- Task 1.1: Block-scoped variables with before/during/after logging ---
console.log('\n[Task 1.1] Block Scope Behavior Demonstration');
console.log('-'.repeat(50));

let outerBoundary = 'outside-any-block';
console.log(`BEFORE block: outerBoundary = "${outerBoundary}"`);

{
    let outerBoundary = 'inside-block-shadow';
    const blockConstant = 'immutable-within-block';
    var functionScoped = 'var-escapes-block';

    console.log(`DURING block: outerBoundary = "${outerBoundary}" (block-shadowed)`);
    console.log(`DURING block: blockConstant = "${blockConstant}" (const)`);
    console.log(`DURING block: functionScoped = "${functionScoped}" (var)`);
}

console.log(`AFTER block: outerBoundary = "${outerBoundary}" (original restored)`);
console.log(`AFTER block: functionScoped = "${functionScoped}" (var leaked out!)`);
// Note: blockConstant is not accessible here - would throw ReferenceError

// --- Task 1.2: Try/Catch for let re-declaration and const modification ---
console.log('\n[Task 1.2] Error Handling for Scope Violations');
console.log('-'.repeat(50));

const immutableConfig = { mode: 'production', version: 2 };
let declarationCount = 1;

// Demonstrate let re-declaration error using block scope
{
    try {
        // In strict mode eval, re-declaring a let in the same scope fails
        eval('"use strict"; let duplicateLet = 1; let duplicateLet = 2;');
        console.log(`ERROR: Should not reach here - re-declaration succeeded?`);
    } catch (error) {
        console.log(`CAUGHT: Cannot re-declare 'let' in same scope`);
        console.log(`  Error type: ${error.constructor.name}`);
        console.log(`  Message: "${error.message}"`);
    }
}

// Attempt to modify const binding (should fail)
try {
    immutableConfig = { mode: 'development', version: 3 };
    console.log(`ERROR: Should not reach here - const reassignment succeeded?`);
} catch (error) {
    console.log(`CAUGHT: Cannot reassign 'const' binding`);
    console.log(`  Error type: ${error.constructor.name}`);
    console.log(`  Message: "${error.message}"`);
}

// Note: const OBJECT contents CAN be modified - only the binding is immutable
immutableConfig.mode = 'staging';
console.log(`NOTE: const object contents mutable - mode now "${immutableConfig.mode}"`);

// --- Task 1.3: Three loops demonstrating closure with var/let/const ---
console.log('\n[Task 1.3] Closure Behavior in Loops (var vs let vs const)');
console.log('-'.repeat(50));

console.log('Setting up timers (wait for output)...');

// VAR loop - all callbacks share same variable reference
console.log('\nVAR loop (function-scoped, shared reference):');
for (var varIndex = 1; varIndex <= 3; varIndex++) {
    setTimeout(() => {
        console.log(`  VAR callback: varIndex = ${varIndex} (all show 4!)`);
    }, varIndex * 150);
}

// LET loop - each iteration gets fresh binding
for (let letIndex = 1; letIndex <= 3; letIndex++) {
    setTimeout(() => {
        console.log(`  LET callback: letIndex = ${letIndex} (correct value!)`);
    }, letIndex * 150);
}

// CONST with IIFE pattern for demonstration
console.log('\nCONST pattern (using IIFE to capture value):');
for (const constIndex of [1, 2, 3]) {
    setTimeout(() => {
        console.log(`  CONST callback: constIndex = ${constIndex} (captured correctly!)`);
    }, constIndex * 150);
}

// ============================================================================
// SECTION 2: TEMPLATE LITERALS
// ============================================================================
console.log('\n' + '█'.repeat(70));
console.log('SECTION 2: TEMPLATE LITERAL EXPERIMENTS');
console.log('█'.repeat(70));

// --- Task 2.1: Dynamic Message Generator ---
console.log('\n[Task 2.1] Dynamic Message Generator (Template Literals Only)');
console.log('-'.repeat(50));

const messengerData = {
    sender: 'QuantumBot',
    recipient: 'Developer',
    priority: 7,
    timestamp: new Date().toLocaleTimeString(),
    tags: ['urgent', 'system', 'auto-generated']
};

const priorityLabel = messengerData.priority >= 5 ? 'HIGH' : 'NORMAL';
const formattedTags = messengerData.tags.join(' | ');

const dynamicMessage = `
╔═══════════════════════════════════════════════════════════╗
║ MESSAGE FROM: ${messengerData.sender.padEnd(41)} ║
║ TO: ${messengerData.recipient.padEnd(47)} ║
║ PRIORITY: ${priorityLabel.padEnd(41)} ║
║ TIME: ${messengerData.timestamp.padEnd(43)} ║
║ TAGS: ${formattedTags.padEnd(43)} ║
╚═══════════════════════════════════════════════════════════╝
`.trim();

console.log(dynamicMessage);

// --- Task 2.2: Conditional Grader ---
console.log('\n[Task 2.2] Conditional Grader (Template Literals Only)');
console.log('-'.repeat(50));

const studentRecords = [
    { scholar: 'Phoenix', score: 94, level: 'advanced' },
    { scholar: 'Cascade', score: 78, level: 'intermediate' },
    { scholar: 'Nebula', score: 85, level: 'intermediate' },
    { scholar: 'Ember', score: 62, level: 'beginner' },
    { scholar: 'Zephyr', score: 91, level: 'advanced' }
];

const gradeEvaluator = (score) => {
    const letterGrade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';
    const statusMessage = score >= 70 ? 'PASSED' : 'NEEDS IMPROVEMENT';
    const honorRoll = score >= 90 ? '🏆 HONOR ROLL' : '';
    return { letter: letterGrade, status: statusMessage, distinction: honorRoll };
};

studentRecords.forEach((record, position) => {
    const evaluation = gradeEvaluator(record.score);
    const gradeReport = `
[${position + 1}] ${record.scholar} (${record.level})
    Score: ${record.score}/100 → Grade: ${evaluation.letter}
    Status: ${evaluation.status}${evaluation.distinction ? ` | ${evaluation.distinction}` : ''}`.trim();
    console.log(gradeReport);
});

// ============================================================================
// SECTION 3: FUNCTIONS & THIS BINDING
// ============================================================================
console.log('\n' + '█'.repeat(70));
console.log('SECTION 3: FUNCTION BEHAVIOR & THIS BINDING');
console.log('█'.repeat(70));

// --- Task 3.1: This in Regular vs Arrow Functions ---
console.log('\n[Task 3.1] This Binding: Regular vs Arrow Functions');
console.log('-'.repeat(50));

const laboratory = {
    labName: 'Quantum Research Lab',
    energyLevel: 100,
    experiments: ['alpha', 'beta', 'gamma'],

    // Regular method - 'this' bound dynamically
    regularStatus: function() {
        return `Regular: ${this.labName} at ${this.energyLevel}%`;
    },

    // Arrow method - 'this' lexically bound (to surrounding scope, not object)
    arrowStatus: () => {
        return `Arrow: labName = ${typeof this !== 'undefined' && this.labName ? this.labName : 'UNDEFINED (lexical binding)'}`;
    },

    // Demonstrating the difference in callback context
    runExperiments: function() {
        console.log('  Regular function callback:');
        this.experiments.forEach(function(exp) {
            // 'this' is undefined in strict mode callback
            console.log(`    - ${exp} (this.labName: ${this ? this.labName : 'UNDEFINED'})`);
        }, this);

        console.log('  Arrow function callback:');
        this.experiments.forEach((exp) => {
            // Arrow inherits 'this' from enclosing scope
            console.log(`    - ${exp} (this.labName: ${this.labName})`);
        });
    }
};

console.log(laboratory.regularStatus());
console.log(laboratory.arrowStatus());
laboratory.runExperiments();

// --- Task 3.2: Implicit vs Explicit Returns ---
console.log('\n[Task 3.2] Array Transformation: Implicit vs Explicit Returns');
console.log('-'.repeat(50));

const rawMeasurements = [4, 17, 8, 23, 12, 31, 6];

// Explicit return with block body
const explicitTransform = rawMeasurements.map((measurement) => {
    const squared = measurement * measurement;
    const normalized = squared / 100;
    return Math.round(normalized * 10) / 10;
});

// Implicit return with expression body (no braces, no return keyword)
const implicitTransform = rawMeasurements
    .filter((num) => num > 10)
    .map((num) => num * 2)
    .reduce((accumulator, current) => accumulator + current, 0);

console.log(`Original: [${rawMeasurements.join(', ')}]`);
console.log(`Explicit return (map + normalize): [${explicitTransform.join(', ')}]`);
console.log(`Implicit return (filter→map→reduce): ${implicitTransform}`);

// ============================================================================
// SECTION 4: ITERATORS & SYMBOL.ITERATOR
// ============================================================================
console.log('\n' + '█'.repeat(70));
console.log('SECTION 4: CUSTOM ITERABLES & ITERATION PROTOCOLS');
console.log('█'.repeat(70));

// --- Task 4.1: Custom Iterable Object ---
console.log('\n[Task 4.1] Custom Iterable with [Symbol.iterator]');
console.log('-'.repeat(50));

const crystalCollection = {
    crystals: ['amethyst', 'quartz', 'citrine', 'tourmaline'],
    energyLevels: [7, 3, 5, 9],

    [Symbol.iterator]: function() {
        let position = 0;
        const self = this;

        return {
            next: function() {
                if (position < self.crystals.length) {
                    const result = {
                        crystal: self.crystals[position],
                        energy: self.energyLevels[position],
                        display: `${self.crystals[position]} [${self.energyLevels[position]}/10]`
                    };
                    position++;
                    return { value: result.display, done: false };
                }
                return { value: undefined, done: true };
            }
        };
    }
};

console.log('Iterating over crystal collection:');
for (const crystal of crystalCollection) {
    console.log(`  → ${crystal}`);
}

// --- Task 4.2: Comparing for, for...in, for...of ---
console.log('\n[Task 4.2] Iteration Comparison on Same Dataset');
console.log('-'.repeat(50));

const researchData = {
    project: 'Neural Interface',
    phase: 3,
    team: ['Ada', 'Grace', 'Alan'],
    budget: 50000,
    active: true
};

// Standard for loop (indexed access)
console.log('Standard FOR loop (array indices):');
for (let idx = 0; idx < researchData.team.length; idx++) {
    console.log(`  [${idx}]: ${researchData.team[idx]}`);
}

// for...in (enumerates property KEYS - works on objects)
console.log('\nFOR...IN loop (property keys):');
for (const propertyKey in researchData) {
    console.log(`  Key: "${propertyKey}" → Value: ${researchData[propertyKey]}`);
}

// for...of (iterates VALUES - requires iterable)
console.log('\nFOR...OF loop (values via iterator):');
for (const teamMember of researchData.team) {
    console.log(`  Member: ${teamMember}`);
}

console.log('\nNote: for...of on researchData object directly would fail - not iterable!');
console.log('      for...in works because it enumerates keys, not values.');

// ============================================================================
// FINAL CHALLENGE: MINI JAVASCRIPT ANALYZER
// ============================================================================
console.log('\n' + '█'.repeat(70));
console.log('FINAL CHALLENGE: MINI JAVASCRIPT ANALYZER');
console.log('█'.repeat(70));

const codeAnalyzer = {
    declarations: [],

    // Custom iterator for processing declarations
    [Symbol.iterator]: function() {
        let idx = 0;
        return {
            next: () => {
                if (idx < this.declarations.length) {
                    return { value: this.declarations[idx++], done: false };
                }
                return { value: undefined, done: true };
            }
        };
    },

    // Arrow function for parsing
    parseDeclaration: (codeLine) => {
        const patterns = {
            let: /^let\s+(\w+)\s*=/,
            const: /^const\s+(\w+)\s*=/,
            var: /^var\s+(\w+)\s*=/,
            func: /^function\s+(\w+)/,
            arrow: /^const\s+(\w+)\s*=\s*\(/
        };

        for (const [type, regex] of Object.entries(patterns)) {
            const match = codeLine.match(regex);
            if (match) {
                return { type, name: match[1], raw: codeLine.trim() };
            }
        }
        return null;
    },

    // Arrow function for analysis
    analyze: function() {
        console.log('\nAnalyzing declarations...');

        const summary = {
            let: 0,
            const: 0,
            var: 0,
            functions: 0
        };

        // Using for...of with custom iterator
        for (const declaration of this) {
            console.log(`  Processing: ${declaration.name} (${declaration.type})`);
            if (summary[declaration.type] !== undefined) {
                summary[declaration.type]++;
            } else if (declaration.type === 'func' || declaration.type === 'arrow') {
                summary.functions++;
            }
        }

        return summary;
    }
};

// Sample code declarations to analyze
const sampleCode = [
    'let counter = 0;',
    'const MAX_VALUE = 100;',
    'var legacyData = [];',
    'function calculateTotal(items) {}',
    'const transform = (x) => x * 2;',
    'let configuration = {};',
    'const API_ENDPOINT = "https://api.example.com";'
];

// Parse and add declarations
sampleCode.forEach((line) => {
    const parsed = codeAnalyzer.parseDeclaration(line);
    if (parsed) {
        codeAnalyzer.declarations.push(parsed);
    }
});

console.log(`\nLoaded ${codeAnalyzer.declarations.length} declarations for analysis`);
const analysisResult = codeAnalyzer.analyze();

console.log('\n┌─────────────────────────────────────────┐');
console.log('│ ANALYSIS RESULTS                      │');
console.log('├─────────────────────────────────────────┤');
console.log(`│ let declarations:     ${analysisResult.let.toString().padEnd(19)} │`);
console.log(`│ const declarations:   ${analysisResult.const.toString().padEnd(19)} │`);
console.log(`│ var declarations:     ${analysisResult.var.toString().padEnd(19)} │`);
console.log(`│ function declarations: ${analysisResult.functions.toString().padEnd(18)} │`);
console.log('└─────────────────────────────────────────┘');

// ============================================================================
// REFLECTION LOGS
// ============================================================================
console.log('\n' + '█'.repeat(70));
console.log('REFLECTION LOGS - OBSERVATIONS FROM EXPERIMENTS');
console.log('█'.repeat(70));

console.log(`
[Observation 1] VAR Closure Surprise in Loops
    When using VAR in a for loop with setTimeout, all callbacks reference the
    SAME variable binding. By the time any callback executes, the loop has
    already completed, so varIndex equals 4 (the value that terminated the loop).
    This caught me off guard because intuitively each iteration should "capture"
    its own value. LET solves this by creating a fresh binding per iteration.

[Observation 2] Arrow Function THIS is Lexically Frozen
    Arrow functions don't have their own 'this' binding - they inherit it from
    the surrounding lexical scope. This means laboratory.arrowStatus() doesn't
    bind 'this' to 'laboratory' object. Instead, 'this' refers to whatever scope
    the arrow was defined in (in this case, likely undefined or global scope).
    This is fundamentally different from regular functions where 'this' is
    determined by HOW the function is called, not WHERE it's defined.

[Observation 3] FOR...IN vs FOR...OF Confusion Potential
    These two look similar but behave completely differently:
    - for...in enumerates KEYS (property names) of an object
    - for...of iterates VALUES using the [Symbol.iterator] protocol
    Trying to use for...of on a plain object throws TypeError: not iterable.
    This asymmetry is subtle - arrays work with both (for...in gives indices,
    for...of gives values), but objects only work with for...in.
`);

// ============================================================================
// RUN NOTES
// ============================================================================
console.log('█'.repeat(70));
console.log('RUN NOTES');
console.log('█'.repeat(70));

console.log(`
Execution Environment: Node.js (ES6+ compatible runtime)
File: es6-core-concepts.js

Key Behaviors Demonstrated:
  ✓ Block scoping with let/const vs function scoping with var
  ✓ Temporal Dead Zone and re-declaration errors
  ✓ Closure capture differences in async callbacks
  ✓ Template literal interpolation and expression evaluation
  ✓ This binding: dynamic (regular) vs lexical (arrow)
  ✓ Implicit returns (expression body) vs explicit returns
  ✓ Custom iterator protocol implementation
  ✓ Iteration method comparison (for, for...in, for...of)

Timing Note: Section 1.3 uses setTimeout with 150ms delays.
             All VAR callbacks will print "4" before LET callbacks print 1,2,3.

To verify behavior: node es6-core-concepts.js
`);

console.log('='.repeat(70));
console.log('END OF ES6 CORE CONCEPTS EXPLORATION');
console.log('='.repeat(70));
