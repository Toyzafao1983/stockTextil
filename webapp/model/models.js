sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device"
], 
function (JSONModel, Device) {
    "use strict";

    return {
        /**
         * Provides runtime information for the device the UI5 app is running on as a JSONModel.
         * @returns {sap.ui.model.json.JSONModel} The device model.
         */
        createDeviceModel: function () {
            var oModel = new JSONModel(Device);
            oModel.setDefaultBindingMode("OneWay");
            return oModel;
        },
        createModelProyect: function(){
            var oModel = {
                Main: {
                    filter: {
                        cbCodMat: "",
                        idescription: "",
                        iMatGroup: "",
                        cbBrand: "",
                        cbTextiArt: "",
                        iSelve: "",
                        iMinFootage: "",
                        iMaxFootage: "",
                        cbFortmat: "",
                        cbCali: "",
                        cbStyle: ""
                    }
                },
                oReporte:[],
                oDetalle:{},
                oCabecera:{},
                sIdioma:"esp"
            };
            return oModel;
        },
        oModelUser: function(){
            let oModel = {
                "schemas": [
                    "urn:ietf:params:scim:api:messages:2.0:ListResponse"
                ],
                "totalResults": 1,
                "itemsPerPage": 100,
                "Resources": [
                    {
                        "id": "P000178",
                        "userUuid": "1da90deb-d81a-4684-855a-90714c179f89",
                        "userName": "latencio",
                        "displayName": "mestefo",
                        "userType": "public",
                        "sourceSystem": "15",
                        "passwordStatus": "enabled",
                        "mailVerified": "TRUE",
                        "passwordPolicy": "https://accounts.sap.com/policy/passwords/sap/enterprise/1.0",
                        "passwordFailedLoginAttempts": "0",
                        "passwordLoginTime": "2025-05-21T02:20:07Z",
                        "loginTime": "2025-05-21T02:20:07Z",
                        "passwordSetTime": "2025-01-29T23:18:31Z",
                        "schemas": [
                            "urn:ietf:params:scim:schemas:core:2.0:User",
                            "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User",
                            "urn:sap:cloud:scim:schemas:extension:custom:2.0:User"
                        ],
                        "active": true,
                        "meta": {
                            "location": "https://azb1ikez3.accounts.ondemand.com/service/scim/Users/P000178",
                            "resourceType": "User",
                            "version": "1.0",
                            "created": "2025-01-29T22:44:19Z",
                            "lastModified": "2025-04-25T16:32:27Z"
                        },
                        "emails": [
                            {
                                "value": "kestefo@ravaconsulting.com.pe",
                                "primary": true
                            }
                        ],
                        "name": {
                            "givenName": "Usuario",
                            "familyName": "Externo"
                        },
                        "groups": [
                            {
                                "value": "LAYT_INT_ADM",
                                "$ref": "https://azb1ikez3.accounts.ondemand.com/service/scim/Groups/680c41e7ee8f9025895c5aab",
                                "display": "LAYT_INT_ADM"
                            }
                        ],
                        "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User": {}
                    }
                ]
            }
            return oModel;
        },
        oModelUserExt: function(){
            let oModel = {
                "schemas": [
                    "urn:ietf:params:scim:api:messages:2.0:ListResponse"
                ],
                "totalResults": 1,
                "itemsPerPage": 100,
                "Resources": [
                    {
                        "id": "P000178",
                        "userUuid": "1da90deb-d81a-4684-855a-90714c179f89",
                        "userName": "latencio",
                        "displayName": "msoler",
                        "userType": "public",
                        "sourceSystem": "15",
                        "passwordStatus": "enabled",
                        "mailVerified": "TRUE",
                        "passwordPolicy": "https://accounts.sap.com/policy/passwords/sap/enterprise/1.0",
                        "passwordFailedLoginAttempts": "0",
                        "passwordLoginTime": "2025-05-21T02:20:07Z",
                        "loginTime": "2025-05-21T02:20:07Z",
                        "passwordSetTime": "2025-01-29T23:18:31Z",
                        "schemas": [
                            "urn:ietf:params:scim:schemas:core:2.0:User",
                            "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User",
                            "urn:sap:cloud:scim:schemas:extension:custom:2.0:User"
                        ],
                        "active": true,
                        "meta": {
                            "location": "https://azb1ikez3.accounts.ondemand.com/service/scim/Users/P000178",
                            "resourceType": "User",
                            "version": "1.0",
                            "created": "2025-01-29T22:44:19Z",
                            "lastModified": "2025-04-25T16:32:27Z"
                        },
                        "emails": [
                            {
                                "value": "kestefo@ravaconsulting.com.pe",
                                "primary": true
                            }
                        ],
                        "name": {
                            "givenName": "Usuario",
                            "familyName": "Interno"
                        },
                        "groups": [
                            {
                                "value": "LAYT_INT_EXT",
                                "$ref": "https://azb1ikez3.accounts.ondemand.com/service/scim/Groups/680c41e7ee8f9025895c5aab",
                                "display": "LAYT_INT_EXT"
                            }
                        ],
                        "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User": {}
                    }
                ]
            }
            return oModel;
        },
        oModelPrueba: function(){
            let oModel = { }
            return oModel;
        },
        JsonGrupMat: function(context){
            var oModel = {
                "d":{
                    "results": [
                        {
                            "sKey": "1",
                            "sText": this.getI18nText(context,"TxtGrupMat1")
                        },
                        {
                            "sKey": "2",
                            "sText": this.getI18nText(context,"TxtGrupMat2")
                        },
                        {
                            "sKey": "3",
                            "sText": this.getI18nText(context,"TxtGrupMat3")
                        }
            
                    ]
                }
            };
            return oModel;
        },
        JsonCodigo: function(context){
            var oModel = {
                "d":{
                    "results": [
                        {
                            "sKey": "1",
                            "sText": this.getI18nText(context,"TxtCodi1")
                        },
                        {
                            "sKey": "2",
                            "sText": this.getI18nText(context,"TxtCodi2")
                        },
                        {
                            "sKey": "3",
                            "sText": this.getI18nText(context,"TxtCodi3")
                        },
                        {
                            "sKey": "4",
                            "sText": this.getI18nText(context,"TxtCodi4")
                        }
            
                    ]
                }
            };
            return oModel;
        },
        JsonMarca: function(context){
            var oModel = {
                "d":{
                    "results": [
                        {
                            "sKey": "1",
                            "sText": this.getI18nText(context,"TxtMarca1")
                        },
                        {
                            "sKey": "2",
                            "sText": this.getI18nText(context,"TxtMarca2")
                        },
                        {
                            "sKey": "3",
                            "sText": this.getI18nText(context,"TxtMarca3")
                        }
            
                    ]
                }
            };
            return oModel;
        },
        JsonArtTextil: function(context){
            var oModel = {
                "d":{
                    "results": [
                        {
                            "sKey": "1",
                            "sText": this.getI18nText(context,"TxtArtTextil1")
                        },
                        {
                            "sKey": "2",
                            "sText": this.getI18nText(context,"TxtArtTextil2")
                        },
                        {
                            "sKey": "3",
                            "sText": this.getI18nText(context,"TxtArtTextil3")
                        }
            
                    ]
                }
            };
            return oModel;
        },
        JsonReporte: function(){
            var oModel = {
                "d":{
                    "results":[
                        {
                            "txt1": "11111-450",
                            "txt2": "Barrington",
                            "txt3": "MT",
                            "txt4": 80,
                            "txt5": 20,
                            "txt6": 30,
                            "txt7": 10
                          
                            
                        },
                        {
                            "txt1": "11111-452",
                            "txt2": "Barrington",
                            "txt3": "MT",
                            "txt4": 20,
                            "txt5": 0,
                            "txt6": 15,
                            "txt7": 5
                            
                        },
                        {
                            "txt1": "11111-489",
                            "txt2": "Lafayette",
                            "txt3": "MT",
                            "txt4": 70,
                            "txt5": 10,
                            "txt6": 20,
                            "txt7": 15
                            
                        },
                        {
                            "txt1": "11111-458",
                            "txt2": "Lafayette",
                            "txt3": "MT",
                            "txt4": 100,
                            "txt5": 0,
                            "txt6": 30,
                            "txt7": 50
                            
                        }
                    ]
                }
            };
            return oModel;
        },
        JsonOrillo: function(context){
            var oModel = {
                "d":{
                    "results": [
                        {
                            "sKey": "1",
                            "sText": this.getI18nText(context,"TxtOrillo1")
                        },
                        {
                            "sKey": "2",
                            "sText": this.getI18nText(context,"TxtOrillo2")
                        },
                        {
                            "sKey": "3",
                            "sText": this.getI18nText(context,"TxtOrillo3")
                        }
            
                    ]
                }
            };
            return oModel;
        },
        JsonListDespacho: function(){
            var oModel = {
                "d":{
                    "results":[
                        {
                            "txt1": "1000985",
                            "txt2": "00080663146",
                            "txt3": "30/05/2025",
                            "txt4": "AV. TAHUANTINSUYO 1119 URB VALLE DEL SOL",
                            "txt5": "09-T141-0001580",
                            "txt6": "8",
                            "txt7": 12836.090,
                            "txt8": 12638.470,
                            "txt9": "8"
                        },
                        {
                            "txt1": "1000795",
                            "txt2": "",
                            "txt3": "",
                            "txt4": "",
                            "txt5": "",
                            "txt6": "",
                            "txt7": "",
                            "txt8": "",
                            "txt9": ""
                        },
                        {
                            "txt1": "208895",
                            "txt2": "00080659856",
                            "txt3": "01/06/2025",
                            "txt4": "AV. ARGENTINA 3190 CALLAO",
                            "txt5": "09-T141-0001736",
                            "txt6": "12",
                            "txt7": 48965.070,
                            "txt8": 48569.445,
                            "txt9": "12"
                        }
                    ]
                }
            };
            return oModel;
        },
        JsonListFacturas: function(){
            var oModel = {
                "d":{
                    "results":[
                        {
                            "txt1": "1000985",
                            "txt2": "01-FF48-00096555",
                            "txt3": "",
                            "txt4": "PEN",
                            "txt5": 7204.50,
                            "txt6": -1152.72,
                            "txt7": 1174.68,
                            "txt8": 7700.700,
                            "txt9": "30/05/2025",
                            "txt10": "FN03-Factura Negociable 60 días"
                        },
                        {
                            "txt1": "1000985",
                            "txt2": "01-FF48-00096554",
                            "txt3": "",
                            "txt4": "PEN",
                            "txt5": 7354.67,
                            "txt6": -1176.75,
                            "txt7": 1197.39,
                            "txt8": 7849.550,
                            "txt9": "30/05/2025",
                            "txt10": "FN17-Factura Negociable 53 días"
                        },
                        {
                            "txt1": "1000795",
                            "txt2": "",
                            "txt3": "",
                            "txt4": "",
                            "txt5": "",
                            "txt6": "",
                            "txt7": "",
                            "txt8": "",
                            "txt9": "",
                            "txt10": "",
                        },
                        {
                            "txt1": "208895",
                            "txt2": "01-FF48-00097000",
                            "txt3": "",
                            "txt4": "PEN",
                            "txt5": 1789.69,
                            "txt6": -175.24,
                            "txt7": 256.25,
                            "txt8": 1870.700,
                            "txt9": "01/06/2025",
                            "txt10": "FN09-Factura Negociable 30 días"
                        
                        }
                    ]
                }
            };
            return oModel;
        },
        JsonDetSeguimiento: function(){
            var oModel = {
                "d":{
                    "results":[
                        {
                            "txt1": "30900",
                            "txt2": "1",
                            "txt3": "901997",
                            "txt4": "Matrial Prueba 123",
                            "txt5": "M2",
                            "txt6": 1757.35,
                            "txt7": ""
                        },
                        {
                            "txt1": "30900",
                            "txt2": "2",
                            "txt3": "902051",
                            "txt4": "Material Prueba Ejemplo",
                            "txt5": "M2",
                            "txt6": 592.8,
                            "txt7": ""
                        
                        }
                    ]
                }
            };
            return oModel;
        },
        getI18nText: function (context,sText) {
			return context.oView.getModel("i18n") === undefined ? false : context.oView.getModel("i18n").getResourceBundle().getText(sText);
		},
        
    };

});