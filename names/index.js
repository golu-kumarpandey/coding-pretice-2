const cityList = require('../country/state/city/index.js')
const firstName = require("../utilities/utils/index.js")

const getPeopleInCity = cityList => {
    const resultList = firstName(cityList)
    return resultList
    
}

console.log(getPeopleInCity(cityList))

module.exports = getPeopleInCity


