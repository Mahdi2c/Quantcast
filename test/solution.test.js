const { mostActiveCookies } = require("../src/solution");
const {
    CSV_QUANT_CAST_DATA,
    CSV_DATA,
    CSV_EMPTY_DATA,
    CSV_UNIQUE_COOKIES_DATA,
    CSV_SAME_DATES_DATA,
} = require("./mockData");

describe("Most active cookie(s) when:", () => {
    it("one most active cookie", () => {
        expect(mostActiveCookies(CSV_DATA,"2019-12-09")).toEqual(["cookieA"]);
    });

    it("QuantCast example test", () => {
        expect(mostActiveCookies(CSV_QUANT_CAST_DATA,"2018-12-09")).toEqual(["AtY0laUfhglK3lC7"]);
    });

    it("csv file has empty data", () => {
        expect(mostActiveCookies(CSV_EMPTY_DATA,"2019-12-09")).toEqual([])
    });

    it("no active cookies in specific date", () => {
        expect(mostActiveCookies(CSV_DATA,"2022-12-09")).toEqual([])
    });

    it("all entries have the same date", () => {
        expect(mostActiveCookies(CSV_SAME_DATES_DATA,"2018-12-09")).toEqual(["cookieC","cookieA", "cookieB",])
    });

    it("all cookies are unique", () => {
        expect(mostActiveCookies(CSV_UNIQUE_COOKIES_DATA,"2018-12-09")).toEqual(["cookieA", "cookieB", "cookieC", "cookieD"])
    });

    it("multiple cookies that are active the same amount", () => {
        expect(mostActiveCookies(CSV_DATA,"2018-01-09")).toEqual(["cookieB", "cookieA"]);
    });
});