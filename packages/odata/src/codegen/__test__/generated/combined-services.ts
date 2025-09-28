/*
* This code was GENERATED using the vite plugin odata-codegen.
* It contains TypeScript type definitions for OData services.
* Do not modify this file manually as it will be overwritten on the next build.
* For any changes, update the OData service definitions or plugin configuration.
*/

/* eslint-disable */
/* prettier-ignore */

import { OData, type TOdataDummyInterface, type TODataOptions } from "notsapodata"


/**
 * Fields and Keys as Constants
 * 
 * Model: sapService
 */
export const sapServiceConsts = {
  "com.sap.gateway.srvd.z_demo_orders.v0001": {
    "order_itemsType": {
      fields: ["OrderNo", "ItemNo", "ScheduleNo", "Partner", "CustomerGroup", "DeliveryStatus", "OrderCurrency", "OrderAmount", "LocalCurrency", "LocalAmount", "Currency", "Amount", "StoreId", "bukrs", "StoreName", "ReferenceNo", "DeliveryNo", "Kind", "OrderDate", "PaymentMethod", "PaymentMethodText", "AccountNo", "DueDate", "DeliveryDate", "TaxId", "ProductLine", "country", "HoldReason", "HoldReasonText", "PaymentHold", "PaymentHoldText", "StoreStatus", "AccountManagerid", "region", "districtid", "KindText", "ItemText", "Text", "PostingDate", "shipmentlot", "FulfillmentStep", "ProductText"] as const,
      keys: ["OrderNo", "ItemNo", "ScheduleNo"] as const,
      measures: ["LocalAmount"] as const,
    },
  },
};

/**
 * Types for Keys and Fields
 * 
 * Model: sapService
 */
export interface TSapService {
  "com.sap.gateway.srvd.z_demo_orders.v0001": {
    "order_itemsType": {
      fields: (typeof sapServiceConsts)["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["fields"][number];
      keys: (typeof sapServiceConsts)["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["keys"][number];
      measures: (typeof sapServiceConsts)["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["measures"][number];
    };
  };
}

/**
 * Main OData Interface
 * 
 * Model: sapService
 */
export interface TSapServiceOData extends TOdataDummyInterface {
  entitySets: {
    'order_items': "com.sap.gateway.srvd.z_demo_orders.v0001.order_itemsType";
  };
  entityTypes: {
    'com.sap.gateway.srvd.z_demo_orders.v0001.order_itemsType': {
      keys: TSapService["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["keys"];
      fields: TSapService["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["fields"];
      measures: TSapService["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["measures"];
      navToMany: {};
      navToOne: {};
      record: {
        OrderNo: string;
        ItemNo: string;
        ScheduleNo: string;
        Partner: string;
        CustomerGroup: string;
        DeliveryStatus: string;
        OrderCurrency: string;
        OrderAmount: number;
        LocalCurrency: string;
        LocalAmount: number;
        Currency: string;
        Amount: number;
        StoreId: string;
        bukrs: string;
        StoreName: string;
        ReferenceNo: string;
        DeliveryNo: string;
        Kind: string;
        OrderDate?: string;
        PaymentMethod: string;
        PaymentMethodText: string;
        AccountNo: string;
        DueDate?: string;
        DeliveryDate?: string;
        TaxId: string;
        ProductLine: string;
        country: string;
        HoldReason: string;
        HoldReasonText: string;
        PaymentHold: string;
        PaymentHoldText: string;
        StoreStatus: string;
        AccountManagerid: string;
        region: string;
        districtid: string;
        KindText: string;
        ItemText: string;
        Text: string;
        PostingDate?: string;
        shipmentlot: string;
        FulfillmentStep: string;
        ProductText: string;
      };
      actions: never;
      functions: never;
    };
  };
  complexTypes: {};
  enumTypes: {};
  functions: {};
  actions: {};
}

/**
 * oData class
 * 
 * Model: SapService
 * 
 * @example
 * const model = SapService.getInstance()
 */
export class SapService extends OData<TSapServiceOData> {
  public static readonly serviceName = "sapService" as const;
  private static instance?: SapService;
  public static getInstance() {
    if (!SapService.instance) {
      SapService.instance = new SapService()
    }
    return SapService.instance
  }
  public static async entitySet<T extends keyof TSapServiceOData['entitySets']>(name: T) {
    const instance = SapService.getInstance()
    return instance.entitySet<T>(name)
  }
  private constructor(opts?: TODataOptions) {
    super("sapService", {...opts, path: "/odata/sap-v4"})
  }
}


/**
 * Fields and Keys as Constants
 * 
 * Model: hanaService
 */
export const hanaServiceConsts = {
  "DemoDataService": {
    "MyPartnersParameters": {
      fields: ["YEAR"] as const,
      keys: ["YEAR"] as const,
      measures: [] as const,
    },
    "MyPartnersType": {
      fields: ["Entity_IN", "Entity_IN_issuedBy", "Entity_IN_INType", "Entity_TIN", "Entity_VAT", "Entity_Name", "Entity_Address_CountryCode", "Entity_Address_Free", "Entity_Address_Street", "Entity_Address_BuildingIdentifier", "Entity_Address_SuiteIdentifier", "Entity_Address_FloorIdentifier", "Entity_Address_DistrictName", "Entity_Address_POB", "Entity_Address_PostCode", "Entity_Address_City", "Entity_Address_CountrySubentity", "Entity_FinancialIdentifier", "Entity_AccountNumberType", "Entity_AccountHolderName", "Entity_FinancialIdentifierOtherInfo", "Entity_PermanentEstablishment", "TransportationRental_ConsQ1_currCode", "TransportationRental_ConsQ2_currCode", "TransportationRental_ConsQ3_currCode", "TransportationRental_ConsQ4_currCode", "TransportationRental_FeesQ1_currCode", "TransportationRental_FeesQ2_currCode", "TransportationRental_FeesQ3_currCode", "TransportationRental_FeesQ4_currCode", "BTL_SOURCE", "TransportationRental_TaxQ1_currCode", "TransportationRental_TaxQ2_currCode", "TransportationRental_TaxQ3_currCode", "TransportationRental_TaxQ4_currCode", "PersonalService_ConsQ1_currCode", "PersonalService_ConsQ2_currCode", "PersonalService_ConsQ3_currCode", "PersonalService_ConsQ4_currCode", "PersonalService_FeesQ1_currCode", "PersonalService_FeesQ2_currCode", "PersonalService_FeesQ3_currCode", "PersonalService_FeesQ4_currCode", "PersonalService_TaxQ1_currCode", "PersonalService_TaxQ2_currCode", "PersonalService_TaxQ3_currCode", "PersonalService_TaxQ4_currCode", "Entity_Address_legalAddressType", "Entity_TIN_issuedBy", "Entity_ResCountryCode", "TransportationRental_ConsQ1", "TransportationRental_ConsQ2", "TransportationRental_ConsQ3", "TransportationRental_ConsQ4", "TransportationRental_NumbQ1", "TransportationRental_NumbQ2", "TransportationRental_NumbQ3", "TransportationRental_NumbQ4", "TransportationRental_FeesQ1", "TransportationRental_FeesQ2", "TransportationRental_FeesQ3", "TransportationRental_FeesQ4", "TransportationRental_TaxQ1", "TransportationRental_TaxQ2", "TransportationRental_TaxQ3", "TransportationRental_TaxQ4", "PersonalService_ConsQ1", "PersonalService_ConsQ2", "PersonalService_ConsQ3", "PersonalService_ConsQ4", "PersonalService_NumbQ1", "PersonalService_NumbQ2", "PersonalService_NumbQ3", "PersonalService_NumbQ4", "PersonalService_FeesQ1", "PersonalService_FeesQ2", "PersonalService_FeesQ3", "PersonalService_FeesQ4", "PersonalService_TaxQ1", "PersonalService_TaxQ2", "PersonalService_TaxQ3", "PersonalService_TaxQ4"] as const,
      keys: ["Entity_IN", "Entity_IN_issuedBy", "Entity_IN_INType", "Entity_TIN", "Entity_VAT", "Entity_Name", "Entity_Address_CountryCode", "Entity_Address_Free", "Entity_Address_Street", "Entity_Address_BuildingIdentifier", "Entity_Address_SuiteIdentifier", "Entity_Address_FloorIdentifier", "Entity_Address_DistrictName", "Entity_Address_POB", "Entity_Address_PostCode", "Entity_Address_City", "Entity_Address_CountrySubentity", "Entity_FinancialIdentifier", "Entity_AccountNumberType", "Entity_AccountHolderName", "Entity_FinancialIdentifierOtherInfo", "Entity_PermanentEstablishment", "TransportationRental_ConsQ1_currCode", "TransportationRental_ConsQ2_currCode", "TransportationRental_ConsQ3_currCode", "TransportationRental_ConsQ4_currCode", "TransportationRental_FeesQ1_currCode", "TransportationRental_FeesQ2_currCode", "TransportationRental_FeesQ3_currCode", "TransportationRental_FeesQ4_currCode", "BTL_SOURCE", "TransportationRental_TaxQ1_currCode", "TransportationRental_TaxQ2_currCode", "TransportationRental_TaxQ3_currCode", "TransportationRental_TaxQ4_currCode", "PersonalService_ConsQ1_currCode", "PersonalService_ConsQ2_currCode", "PersonalService_ConsQ3_currCode", "PersonalService_ConsQ4_currCode", "PersonalService_FeesQ1_currCode", "PersonalService_FeesQ2_currCode", "PersonalService_FeesQ3_currCode", "PersonalService_FeesQ4_currCode", "PersonalService_TaxQ1_currCode", "PersonalService_TaxQ2_currCode", "PersonalService_TaxQ3_currCode", "PersonalService_TaxQ4_currCode", "Entity_Address_legalAddressType", "Entity_TIN_issuedBy", "Entity_ResCountryCode"] as const,
      measures: [] as const,
    },
  },
};

/**
 * Types for Keys and Fields
 * 
 * Model: hanaService
 */
export interface THanaService {
  "DemoDataService": {
    "MyPartnersParameters": {
      fields: (typeof hanaServiceConsts)["DemoDataService"]["MyPartnersParameters"]["fields"][number];
      keys: (typeof hanaServiceConsts)["DemoDataService"]["MyPartnersParameters"]["keys"][number];
      measures: (typeof hanaServiceConsts)["DemoDataService"]["MyPartnersParameters"]["measures"][number];
    };
    "MyPartnersType": {
      fields: (typeof hanaServiceConsts)["DemoDataService"]["MyPartnersType"]["fields"][number];
      keys: (typeof hanaServiceConsts)["DemoDataService"]["MyPartnersType"]["keys"][number];
      measures: (typeof hanaServiceConsts)["DemoDataService"]["MyPartnersType"]["measures"][number];
    };
  };
}

/**
 * Main OData Interface
 * 
 * Model: hanaService
 */
export interface THanaServiceOData extends TOdataDummyInterface {
  entitySets: {
    'MyPartners': "DemoDataService.MyPartnersParameters";
  };
  entityTypes: {
    'DemoDataService.MyPartnersParameters': {
      keys: THanaService["DemoDataService"]["MyPartnersParameters"]["keys"];
      fields: THanaService["DemoDataService"]["MyPartnersParameters"]["fields"];
      measures: THanaService["DemoDataService"]["MyPartnersParameters"]["measures"];
      navToMany: {
        Set: "DemoDataService.MyPartnersType";
      };
      navToOne: {};
      record: {
        YEAR: string;
        Set?: Array<THanaServiceOData['entityTypes']['DemoDataService.MyPartnersType']['record']>;
      };
      actions: never;
      functions: never;
    };
    'DemoDataService.MyPartnersType': {
      keys: THanaService["DemoDataService"]["MyPartnersType"]["keys"];
      fields: THanaService["DemoDataService"]["MyPartnersType"]["fields"];
      measures: THanaService["DemoDataService"]["MyPartnersType"]["measures"];
      navToMany: {};
      navToOne: {
        Parameters: "DemoDataService.MyPartnersParameters";
      };
      record: {
        Entity_IN: string;
        Entity_IN_issuedBy: string;
        Entity_IN_INType: string;
        Entity_TIN: string;
        Entity_VAT: string;
        Entity_Name: string;
        Entity_Address_CountryCode: string;
        Entity_Address_Free: string;
        Entity_Address_Street: string;
        Entity_Address_BuildingIdentifier: string;
        Entity_Address_SuiteIdentifier: string;
        Entity_Address_FloorIdentifier: string;
        Entity_Address_DistrictName: string;
        Entity_Address_POB: string;
        Entity_Address_PostCode: string;
        Entity_Address_City: string;
        Entity_Address_CountrySubentity: string;
        Entity_FinancialIdentifier: string;
        Entity_AccountNumberType: string;
        Entity_AccountHolderName: string;
        Entity_FinancialIdentifierOtherInfo: string;
        Entity_PermanentEstablishment: string;
        TransportationRental_ConsQ1_currCode: string;
        TransportationRental_ConsQ2_currCode: string;
        TransportationRental_ConsQ3_currCode: string;
        TransportationRental_ConsQ4_currCode: string;
        TransportationRental_FeesQ1_currCode: string;
        TransportationRental_FeesQ2_currCode: string;
        TransportationRental_FeesQ3_currCode: string;
        TransportationRental_FeesQ4_currCode: string;
        BTL_SOURCE: string;
        TransportationRental_TaxQ1_currCode: string;
        TransportationRental_TaxQ2_currCode: string;
        TransportationRental_TaxQ3_currCode: string;
        TransportationRental_TaxQ4_currCode: string;
        PersonalService_ConsQ1_currCode: string;
        PersonalService_ConsQ2_currCode: string;
        PersonalService_ConsQ3_currCode: string;
        PersonalService_ConsQ4_currCode: string;
        PersonalService_FeesQ1_currCode: string;
        PersonalService_FeesQ2_currCode: string;
        PersonalService_FeesQ3_currCode: string;
        PersonalService_FeesQ4_currCode: string;
        PersonalService_TaxQ1_currCode: string;
        PersonalService_TaxQ2_currCode: string;
        PersonalService_TaxQ3_currCode: string;
        PersonalService_TaxQ4_currCode: string;
        Entity_Address_legalAddressType: string;
        Entity_TIN_issuedBy: string;
        Entity_ResCountryCode: string;
        TransportationRental_ConsQ1?: number;
        TransportationRental_ConsQ2?: number;
        TransportationRental_ConsQ3?: number;
        TransportationRental_ConsQ4?: number;
        TransportationRental_NumbQ1?: number;
        TransportationRental_NumbQ2?: number;
        TransportationRental_NumbQ3?: number;
        TransportationRental_NumbQ4?: number;
        TransportationRental_FeesQ1?: number;
        TransportationRental_FeesQ2?: number;
        TransportationRental_FeesQ3?: number;
        TransportationRental_FeesQ4?: number;
        TransportationRental_TaxQ1?: number;
        TransportationRental_TaxQ2?: number;
        TransportationRental_TaxQ3?: number;
        TransportationRental_TaxQ4?: number;
        PersonalService_ConsQ1?: number;
        PersonalService_ConsQ2?: number;
        PersonalService_ConsQ3?: number;
        PersonalService_ConsQ4?: number;
        PersonalService_NumbQ1?: number;
        PersonalService_NumbQ2?: number;
        PersonalService_NumbQ3?: number;
        PersonalService_NumbQ4?: number;
        PersonalService_FeesQ1?: number;
        PersonalService_FeesQ2?: number;
        PersonalService_FeesQ3?: number;
        PersonalService_FeesQ4?: number;
        PersonalService_TaxQ1?: number;
        PersonalService_TaxQ2?: number;
        PersonalService_TaxQ3?: number;
        PersonalService_TaxQ4?: number;
        Parameters?: THanaServiceOData['entityTypes']['DemoDataService.MyPartnersParameters']['record'] | null;
      };
      actions: never;
      functions: never;
    };
  };
  complexTypes: {};
  enumTypes: {};
  functions: {};
  actions: {};
}

/**
 * oData class
 * 
 * Model: HanaService
 * 
 * @example
 * const model = HanaService.getInstance()
 */
export class HanaService extends OData<THanaServiceOData> {
  public static readonly serviceName = "hanaService" as const;
  private static instance?: HanaService;
  public static getInstance() {
    if (!HanaService.instance) {
      HanaService.instance = new HanaService()
    }
    return HanaService.instance
  }
  public static async entitySet<T extends keyof THanaServiceOData['entitySets']>(name: T) {
    const instance = HanaService.getInstance()
    return instance.entitySet<T>(name)
  }
  private constructor(opts?: TODataOptions) {
    super("hanaService", {...opts, path: "/odata/hana-v4-param"})
  }
}

