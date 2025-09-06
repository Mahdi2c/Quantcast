function getInfoFromCLI(){
    const args = process.argv;
    let fileData;
    let date;
    for (let i = 0; i<args.length; i++){
        if (args[i] === "-f") fileData = getRawData(args[i+1]);
        if (args[i] === "-d") date = args[i+1];
    }
    return { fileData, date };
}

function getRawData(fileName){
    const fs = require('fs');
    try {
        return fs.readFileSync(fileName, 'utf8');
    } catch (err) {
        console.error(`Error parsing "${fileName}":`, err.message);
    }
}

function rawDataToJSON(data){
    const processedData = [];
    if (data){
        const linesOfData = data.split("\n");
        for (let i = 1; i<linesOfData.length; i++){
            const [cookie, timestamp] = linesOfData[i].trim().split(",");
            processedData.push({cookie, timestamp});
        }
    }
    return processedData;
}

function filterInvalidDates(valuesMap, date){
    return valuesMap.filter(m => m.timestamp.startsWith(date));
}

function mapCookieOccurrences(data){
    const cookiesMap = new Map();
    for (const entry of data){
        cookiesMap.set(entry.cookie, (cookiesMap.get(entry.cookie) ?? 0) + 1);
    }
    return cookiesMap;
}

function getMostActiveCookies(filteredDatesData){
    let max = 0;
    let mostActive = [];
    const cookiesMap = mapCookieOccurrences(filteredDatesData);
    for (const [id, occurrence] of cookiesMap) {
        if (occurrence > max) {
            mostActive = [];
            max = occurrence;
            mostActive.push(id);
        } else if (occurrence === max) {
            mostActive.push(id);
        }
    }
    return mostActive;
}

function mostActiveCookies(fileData, date){
    const jsonData = rawDataToJSON(fileData);
    const filteredDatesData = filterInvalidDates(jsonData, date);
    const mostActiveCookie = getMostActiveCookies(filteredDatesData)
    mostActiveCookie.forEach(cookie => console.log(cookie));

    return mostActiveCookie
}

const { fileData, date} = getInfoFromCLI();
mostActiveCookies(fileData, date);

module.exports = { mostActiveCookies };
