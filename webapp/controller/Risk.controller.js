sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";
 
    return Controller.extend("ehsm.controller.Risk", {
        onInit: function () {
            var oModel = this.getOwnerComponent().getModel(); // main OData model
            var oView = this.getView();
 
            oModel.read("/ZCDS_RISK577", {
                success: function (oData) {
                    if (oData.results && oData.results.length > 0) {
                        var oJSONModel = new sap.ui.model.json.JSONModel(oData);
                        oView.setModel(oJSONModel, "RiskModel");
                    } else {
                        MessageToast.show("No Risk data found");
                    }
                },
                error: function () {
                    MessageToast.show("Failed to load Risk data");
                }
            });
        },
        onNavBack: function () {
            var oHistory = History && History.getInstance ? History.getInstance() : null;
            var sPreviousHash = oHistory && oHistory.getPreviousHash ? oHistory.getPreviousHash() : undefined;
            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                // Fallback to Home route
                var oRouter = this.getOwnerComponent().getRouter();
                if (oRouter && oRouter.navTo) {
                    oRouter.navTo("Home", {}, true);
                }
            }
        }
    });
});
 