export const D365Selectors = {
    Login: {
        userName: "#i0116",
        password: "#i0118",
        otp: "#idTxtBx_SAOTCC_OTC",
        dontRememberLogin: "#idBtn_Back"
    },
    PopUp: {
        cancel: "#cancelButton",
        confirm: "#confirmButton"
    },
    DuplicateDetection: {
        ignore: 'button[data-id="ignore_save"]',
        abort: 'button[data-id="close_dialog"]'
    },
    Grid: {
        DataRowWithIndexCheckBox: "div[wj-part='root'] > div[wj-part='cells'] > div.wj-row[aria-rowindex='{0}'] > div.wj-cell.data-selectable"
    },
    DealEnablement: {
        AppId: "ebc310ff-6f5b-f011-8779-6045bd17318e",
        BreadCrumbText: "[data-id='appBreadCrumbText']"
    },
    EYCRM: {
        AppId: "2cfb619a-406a-ed11-81ac-0022486f4e41",
        Opportunities_SubArea: "Opportunities",
        BreadCrumbText: "[data-id='appBreadCrumbText']"
    },
    Profile: {
        Picture: "#mectrl_headerPicture",
        SignOut: "#mectrl_body_signOut"
    }
};