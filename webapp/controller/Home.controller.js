sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";
 
    return Controller.extend("ehsm.controller.Home", {
        onNavToRisk: function () {
            this.getOwnerComponent().getRouter().navTo("Risk");
        },
        onNavToIncident: function () {
            this.getOwnerComponent().getRouter().navTo("Incident");
        }
    });
});