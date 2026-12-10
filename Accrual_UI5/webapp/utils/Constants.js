sap.ui.define([], function () {
    "use strict";

    return {
        /**
         * Constants for External Links
         */
        EXTERNAL_LINKS: {
            IVT: "https://takeda.invoicetrack.com/IVT/",
            PO_DEPLETION_REPORT: "https://app.powerbi.com/groups/me/apps/b4108363-668a-4dd1-9735-5f981f906577/reports/53338b06-f664-4738-9015-c49cf7612397/ReportSection?ctid=57fdf63b-7e22-45a3-83dc-d37003163aae&experience=power-bi"
        },

        /**
         * Constants for application environment
         */
        ENVIRONMENT: {
            WEBIDE: "webide",
            BAS_HOST: "applicationstudio.cloud.sap",
            APP_PATH: "/comtakedaAccrual_UI5",
            XSA_PATH: "/XSA_HTTP_ACCRUAL",
            DEV_EMAIL: "andrei-kyle.hidalgo@takeda.com"
        },

        /**
         * Constants for application routes
         */
        ROUTES: {
            ADMIN: "RouteMain",
            BUSINESS: "BusinessPage"
        },

        /**
         * Constants for user roles
         */
        USER_ROLE: {
            ADMIN_FLAG: "X"
        },

        /**
         * Constants for supported languages
         */
        LANGUAGE: {
            ZH_TW: "ZH-TW",
            ZH_TW_BACKEND: "ZH_TW"
        },
        
        /**
         * Constants for URL Method
         */
        URL_METHODS: {
            POST: "POST"
        }
    };
});