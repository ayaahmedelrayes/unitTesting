const { random, removeDuplicates } = require("../src/utilities")

describe("random function",()=>{
    it("test that the return value is a number",()=>{
        expect(random(2,5)).toBeInstanceOf(Number)
    }),
    it("test if we pass 5,7 it will return a number between 5,7",()=>{
        expect(random(5,7)).toBeGreaterThanOrEqual(5)
        expect(random(5,7)).toBeLessThanOrEqual(7)
    }),
    it("test if we pass 3 it will return NaN",()=>{
        expect(random(3)).toBeNaN()
    })

})
describe("duplicated Array",()=>{
    it("test that the return value is a Array",()=>{
        expect(removeDuplicates([2,5])).toBeInstanceOf(Array)
    })
    it("test that returned array length is correct.",()=>{
        expect(removeDuplicates([2,5]).length).toEqual(2)
        expect(removeDuplicates([2,5,10]).length).toEqual(3)
    })
    it("test that array have unique elements",()=>{
       expect(removeDuplicates([2,5,10,10]).length).toEqual(3)
    })

})