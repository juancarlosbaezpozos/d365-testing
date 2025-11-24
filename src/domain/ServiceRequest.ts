import * as playwright from "playwright";
import { RethrownError } from "../utils/RethrownError";
import { EnsureXrmGetter } from "../xrm/Global";
import { XrmUiTest } from "../xrm/XrmUITest";
import { D365Selectors } from "../domain/D365Selectors";

export class ServiceRequest {
    private _page: playwright.Page;

    constructor(private xrmUiTest: XrmUiTest) {
        this._page = xrmUiTest.page;
        this.xrmUiTest = xrmUiTest;
    }

    /*submitRecord = async () => {
        await this.xrmUiTest.Button.click({ byLabel: "Submit" });

        this._page.on("dialog", dialog => dialog.accept());
        await this._page.click(D365Selectors.SR.Submit, { timeout: 5000 });
        await this.xrmUiTest.waitForIdleness();
    }*/
}