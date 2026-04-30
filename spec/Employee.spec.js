const { Employee } = require("../src/Employee")
describe("calculateSalary", () => {
    
    beforeEach(() => {
        emp = new Employee("aya", 23, 1)
        emp2 = new Employee("belal", 30, 7)
        emp3 = new Employee("moamen", 27, 5)
    })

    it("should return 5000 when yearsOfExp <= 5", () => {
        expect(emp.calculateSalary()).toEqual(5000)
    })
    it("should return 9000 when yearsOfExp > 5", () => {
        expect(emp2.calculateSalary()).toEqual(9000)
    })
    it("should return 9000 when yearsOfExp = 5 boundray", () => {
        expect(emp3.calculateSalary()).toEqual(5000)
    })
})
describe("setSkills", () => {
    let emp3, result;
    beforeEach(() => {
        emp3 = new Employee("moamen", 27, 5)
        result = emp3.setSkills("js", "node")
    })

    it("should return Array ", () => {
        expect(emp3.setSkills(result)).toBeInstanceOf(Array)
    })
    it("should return correct skills Array", () => {
        expect(result).toEqual(["js", "node"])
    })

})
describe("requestTimeOff function", () => {
    beforeEach(() => {
        emp = new Employee("aya", 23, 1)
    })
    it("should deny request if validateDays returns false", () => {

        let hrSystem = {
            validateDays: jasmine.createSpy().and.returnValue(false),
            submitRequest: jasmine.createSpy()
        }
        let result = emp.requestTimeOff(10, hrSystem);
        expect(result).toBe("Time off request denied: invalid number of days.");
        expect(hrSystem.submitRequest).not.toHaveBeenCalled();
    })
    it("should submit request if validateDays returns true", () => {
        let hrSystem = {
            validateDays: jasmine.createSpy().and.returnValue(true),
            submitRequest: jasmine.createSpy()
        }
        let result = emp.requestTimeOff(5, hrSystem)
        expect(result).toBe("Time off request submitted successfully");
        expect(hrSystem.submitRequest).toHaveBeenCalledOnceWith("aya", 5)
    })
    // it("",()=>{

    // })
})
