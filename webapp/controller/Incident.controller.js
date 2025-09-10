 
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";
 
    return Controller.extend("ehsm.controller.Incident", {
        onInit: function () {
            var oModel = this.getOwnerComponent().getModel(); // main OData model
            var oView = this.getView();
 
            // Read Incident Data
            oModel.read("/ZCDS_INCIDENT577", {
                success: function (oData) {
                    if (oData.results && oData.results.length > 0) {
                        var oJSONModel = new JSONModel(oData);
                        oView.setModel(oJSONModel, "IncidentModel");
                    } else {
                        MessageToast.show("No Incident data found");
                    }
                },
                error: function () {
                    MessageToast.show("Failed to load Incident data");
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
 