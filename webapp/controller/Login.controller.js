sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";
 
    return Controller.extend("ehsm.controller.Login", {
        onLogin: function () {
            var empId = this.byId("empId").getValue();
            var password = this.byId("password").getValue();
 
            var oModel = this.getOwnerComponent().getModel();
            var sPath = "/ZCDS_LOGIN577(p_emp_id='" + empId + "',p_password='" + password + "')/Set";
 
            oModel.read(sPath, {
                success: function (oData) {
                    // Ensure results exist
                    if (oData && oData.results && oData.results.length > 0) {
                        var oResult = oData.results[0]; // First result
                        if (oResult.MESSAGE === "Login Successful") {
                            MessageToast.show("Login Successful!");
                            this.getOwnerComponent().getRouter().navTo("Home");
                        } else {
                            this.byId("loginMsg").setText("Invalid credentials");
                        }
                    } else {
                        this.byId("loginMsg").setText("No data returned");
                    }
                }.bind(this),
                error: function (oError) {
                    this.byId("loginMsg").setText("Login failed");
                    console.error(oError);
                }.bind(this)
            });
        }
    });
});