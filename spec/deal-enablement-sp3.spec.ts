import { XrmUiTest } from "../src";
import * as fs from "fs";
import * as playwright from "playwright";
import * as path from "path";
import { TestUtils } from "../src/utils/TestUtils";
import { D365Selectors } from "../src/domain/D365Selectors";
import { CustomData } from "../src/data/CustomData";

const xrmTest = new XrmUiTest();
let browser: playwright.Browser;
let context: playwright.BrowserContext;
let page: playwright.Page;

describe("Deal Enablement SP3", () => {
    beforeAll(async () => {
        jest.setTimeout(60000);

        await xrmTest.launch("chromium", {
            headless: false,
            args: [
                '--disable-setuid-sandbox',
                '--disable-infobars',
                '--start-fullscreen',
                '--window-position=0,0',
                '--window-size=1920,1080',
                '--user-agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/86.0.4240.198 Safari/537.36"'
            ]
        })
            .then(([b, c, p]) => {
                browser = b;
                context = c;
                page = p;
            });
    });

    /**
     * Login to CRM
     */
    test("It should log in", async () => {
        const settingsPath = path.join(__dirname, "../settings.txt");
        const settingsFound = fs.existsSync(settingsPath);
        const config = settingsFound ? fs.readFileSync(settingsPath, { encoding: "utf-8" }) : `${process.env.D365_UI_TEST_URL ?? process.env.CRM_URL ?? ""},${process.env.D365_UI_TEST_USERNAME ?? process.env.USER_NAME ?? ""},${process.env.D365_UI_TEST_PASSWORD ?? process.env.USER_PASSWORD ?? ""},${process.env.D365_UI_TEST_MFA_SECRET ?? process.env.MFA_SECRET ?? ""}`;
        const [url, user, password, mfaSecret] = config.split(",");

        await xrmTest.open(url, { userName: user, password: password, passwordFieldSelector: "#passwordInput" });
    });

    /**
     * Open CRM app
     */
    test("Open crm app", TestUtils.takeScreenShotOnFailure(
        () => page,
        "reports/crm-app-failure.png",
        async () => {
            await xrmTest.Navigation.openAppById(D365Selectors.EYCRM.AppId);
            await xrmTest.waitForIdleness();

            const titleElement = await page.waitForSelector(D365Selectors.EYCRM.BreadCrumbText, { timeout: 10000 });
            const titleText = await titleElement.textContent();
            expect(titleText?.trim()).toBe("EY CRM");

            await page.screenshot({ path: "reports/crm-app-success.png" });
        }
    ));

    /**
     * Filter opportunities by stage
     */
    test("Filter opportunities by stage", TestUtils.takeScreenShotOnFailure(
        () => page,
        "reports/crm-opp-stage-failure.png",
        async () => {
            await xrmTest.Navigation.openAppById(D365Selectors.EYCRM.AppId);
            await xrmTest.Navigation.openSubArea(D365Selectors.EYCRM.Opportunities_SubArea);

            await xrmTest.Grid.filterBeginsWith("Stage", "10");
            await xrmTest.waitForIdleness();

            await page.screenshot({ path: "reports/crm-opp-stage-success.png" });
        }
    ), 80_000);

    /**
     * Create opportunity tier 1
     */
    test("Create opportunity tier 1", TestUtils.takeScreenShotOnFailure(
        () => page,
        "reports/crm-opp-tier1-failure.png",
        async () => {
            await xrmTest.Navigation.openAppById(D365Selectors.EYCRM.AppId);
            await xrmTest.Navigation.openSubArea(D365Selectors.EYCRM.Opportunities_SubArea);

            await xrmTest.Navigation.openCreateForm("opportunity");
            await xrmTest.waitForIdleness();

            await xrmTest.Attribute.setValues({
                "ey_opportunityconfidentialname": "OP-Test-Auto-001",
                "description": "Test opportunity created by automation",
                "ey_pursuittype": "Brand New",
                "parentaccountid": [CustomData.Accounts.AgileBits],
                "ey_anticipatedwindate": new Date("2025-12-15").toISOString(),
                "ey_pursuitleaderid": [CustomData.Users.Tim_Kozack],
                "ey_opportunitypartnerid": [CustomData.Users.Tim_Kozack],
                "transactioncurrencyid": [CustomData.TransactionCurrencies.USD],
                "closeprobability": "15",
                "ey_regionid": [CustomData.Regions.US_Central],
                "ey_country": [CustomData.Countries.USA],
                "ey_servicesid": [CustomData.ServiceCodes[10017]]
            });

            const id = await xrmTest.Entity.save();
            expect(id).not.toBeUndefined();
            expect(id).not.toBeNull();
            expect(id).toHaveLength(36);

            const opportunity_name = await xrmTest.Attribute.getValue("ey_opportunityconfidentialname");
            expect(opportunity_name).not.toBeUndefined();
            expect(opportunity_name).not.toBeNull();
            expect(opportunity_name).not.toHaveLength(0);

            await page.screenshot({ path: "reports/crm-opp-tier1-success.png" });
        }
    ), 120_000);

    /**
     * Logout
     */
    test("Logout", TestUtils.takeScreenShotOnFailure(
        () => page,
        "reports/logout-failure.png",
        async () => {
            await page.click(D365Selectors.Profile.Picture);
            await page.click(D365Selectors.Profile.SignOut);
            await xrmTest.waitForIdleness();

            await page.screenshot({ path: "reports/logout-success.png" });
        }
    ));

    /**
     * Close browser
     */
    afterAll(() => {
        return xrmTest.close();
    });
});