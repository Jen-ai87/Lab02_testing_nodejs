const chai = require('chai');
const expect = chai.expect;
const calculator = require('../calculator');

describe('Calculator Tests', () => {
    
    // Addition Tests
    describe('Addition Tests', () => {
        it('PASS: add(5, 2) should return 7', () => {
            const result = calculator.add(5, 2);
            expect(result).to.equal(7);
        });

        it('FAIL: add(5, 2) should NOT return 8', () => {
            const result = calculator.add(5, 2);
            expect(result).to.not.equal(8);
        });
    });

    // Subtraction Tests
    describe('Subtraction Tests', () => {
        it('PASS: sub(5, 2) should return 3', () => {
            const result = calculator.sub(5, 2);
            expect(result).to.equal(3);
        });

        it('FAIL: sub(5, 2) should NOT return 5', () => {
            const result = calculator.sub(5, 2);
            expect(result).to.not.equal(5);
        });
    });

    // Multiplication Tests
    describe('Multiplication Tests', () => {
        it('PASS: mul(5, 2) should return 10', () => {
            const result = calculator.mul(5, 2);
            expect(result).to.equal(10);
        });

        it('FAIL: mul(5, 2) should NOT return 12', () => {
            const result = calculator.mul(5, 2);
            expect(result).to.not.equal(12);
        });
    });

    // Division Tests
    describe('Division Tests', () => {
        it('PASS: div(10, 2) should return 5', () => {
            const result = calculator.div(10, 2);
            expect(result).to.equal(5);
        });

        it('FAIL: div(10, 2) should NOT return 2', () => {
            const result = calculator.div(10, 2);
            expect(result).to.not.equal(2);
        });
    });
});