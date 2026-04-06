let page;
jest.setTimeout(90000);

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(() => {
  page.close();
});

describe("Github page tests", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/team");
  });

  test("The h1 header content'", async () => {
    jest.setTimeout(120000);
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector("h1");
    const title2 = await page.title();
    expect(title2).toEqual(
      "GitHub · Change is constant. GitHub keeps you ahead. · GitHub",
    );
  });

  test("The first link attribute", async () => {
    jest.setTimeout(100000);
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  });

  test("The page contains Sign in button", async () => {
    jest.setTimeout(150000);
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    const actual = await page.$eval(btnSelector, (link) => link.textContent);
    expect(actual.trim()).toContain("Get started with Team");
  });
});

describe("Github page tests2", () => {
  beforeEach(async () => {
    await page.goto("https://github.com/enterprise");
  });

  test("The titel content'", async () => {
    jest.setTimeout(120000);
    const expected =
      "GitHub Enterprise · The AI-powered developer platform for the agent-ready enterprise · GitHub";

    const title1 = await page.title();

    expect(title1).toEqual(expected);
  });

  test("The first button content", async () => {
    jest.setTimeout(100000);
    const expected = "Enterprise";
    const h1 = await page.$eval(
      "a.Primer_Brand__SubNav-module__SubNav__heading___MAxf6",
      (link) => link.textContent,
    );

    expect(h1).toEqual(expected);
  });

   test("The second button content", async () => {
     jest.setTimeout(150000);
    const expected = "Advanced Security";
    const text1 = await page.$eval("body > div:nth-child(1) > div:nth-child(5) > main:nth-child(1) > react-app:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > nav:nth-child(1) > div:nth-child(1) > ul:nth-child(2) > li:nth-child(1) > a:nth-child(1) > span:nth-child(1)", (link) => link.textContent);
    expect(text1).toContain(expected);
  });
});
