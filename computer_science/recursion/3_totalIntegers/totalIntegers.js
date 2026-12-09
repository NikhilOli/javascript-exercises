const totalIntegers = function(arr) {
        if (typeof arr !== "object" || arr === null) {
        return undefined;
    }
    const values = Object.values(arr);
    const filteredIntegers = values.filter(a => Number.isInteger(a));
    let count = filteredIntegers.length;

    const nestedObjects = values.filter(value => typeof value === "object" && value !== null);
    nestedObjects.forEach(nestedObject => 
        count += totalIntegers(nestedObject)
    )
    return count;
};
  
// Do not edit below this line
module.exports = totalIntegers;
