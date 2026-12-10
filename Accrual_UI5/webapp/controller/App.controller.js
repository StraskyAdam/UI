sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/UIComponent",
    "sap/m/BusyDialog",
    "sap/base/i18n/Localization",
    "sap/m/MessageBox",
    "../utils/Constants"
], function (Controller, UIComponent, BusyDialog, Localization, MessageBox, Constants) {
    "use strict";

    const sHost = window.location.hostname;
    const bIsDevEnv = sHost.startsWith(Constants.ENVIRONMENT.WEBIDE) || sHost.endsWith(Constants.ENVIRONMENT.BAS_HOST);
    const sBasePath = (bIsDevEnv ? "" : Constants.ENVIRONMENT.APP_PATH) + Constants.ENVIRONMENT.XSA_PATH;

    return Controller.extend("com.takeda.Accrual_UI5.controller.App", {
        /**
         * Resolves the user email, then checks the role and updates the user language.
         */
        onInit: function () {
            this.oRouter = UIComponent.getRouterFor(this);
            this._sEmailId = bIsDevEnv
                ? Constants.ENVIRONMENT.DEV_EMAIL
                : sap.ushell.Container.getService("UserInfo").getEmail().toLowerCase();

            this._checkUserRole();
            this._updateUserLanguage();
        },

        /**
         * Navigates to RouteMain for flagged users, otherwise to BusinessPage.
         */
        _checkUserRole: function () {
            const sErrorMessage = this.getOwnerComponent().getModel("i18n").getResourceBundle().getText("message.userrole.error");
            const oBusyDialog = new BusyDialog();
            oBusyDialog.open();

            $.ajax({
                url: `${sBasePath}/xsodata/userRoleID.xsodata/roleParameters(IP_EMAIL='${encodeURIComponent(this._sEmailId)}')/Results`,
                dataType: "json",
                cache: false,
                success: (oData) => {
                    const bIsAdmin = oData?.d?.results?.[0]?.FLAG === Constants.USER_ROLE.ADMIN_FLAG;
                    this.oRouter.navTo(bIsAdmin ? Constants.ROUTES.ADMIN : Constants.ROUTES.BUSINESS);
                },
                error: () => MessageBox.error(sErrorMessage),
                complete: () => oBusyDialog.close()
            });
        },

        /**
         * Saves the current UI language for the user (fire-and-forget).
         */
        _updateUserLanguage: function () {
            const sLang = Localization.getLanguage().toUpperCase();

            $.ajax({
                type: Constants.URL_METHODS.POST,
                url: `${sBasePath}/xsjs/updateUserLang.xsjs`,
                contentType: "application/json; charset=utf-8",
                data: JSON.stringify({
                    EMAIL_ID: this._sEmailId,
                    LANGUAGE: sLang === Constants.LANGUAGE.ZH_TW ? Constants.LANGUAGE.ZH_TW_BACKEND : sLang
                })
            });
        }
    });
});