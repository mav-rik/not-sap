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
 * Model: sapV4
 */
export const sapV4Consts = {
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
 * Model: sapV4
 */
export interface TSapV4 {
  "com.sap.gateway.srvd.z_demo_orders.v0001": {
    "order_itemsType": {
      fields: (typeof sapV4Consts)["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["fields"][number];
      keys: (typeof sapV4Consts)["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["keys"][number];
      measures: (typeof sapV4Consts)["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["measures"][number];
    };
  };
}

/**
 * Main OData Interface
 * 
 * Model: sapV4
 */
export interface TSapV4OData extends TOdataDummyInterface {
  entitySets: {
    'order_items': "com.sap.gateway.srvd.z_demo_orders.v0001.order_itemsType";
  };
  entityTypes: {
    'com.sap.gateway.srvd.z_demo_orders.v0001.order_itemsType': {
      keys: TSapV4["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["keys"];
      fields: TSapV4["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["fields"];
      measures: TSapV4["com.sap.gateway.srvd.z_demo_orders.v0001"]["order_itemsType"]["measures"];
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
 * Model: SapV4
 * 
 * @example
 * const model = SapV4.getInstance()
 */
export class SapV4 extends OData<TSapV4OData> {
  public static readonly serviceName = "sapV4" as const;
  private static instance?: SapV4;
  public static getInstance() {
    if (!SapV4.instance) {
      SapV4.instance = new SapV4()
    }
    return SapV4.instance
  }
  public static async entitySet<T extends keyof TSapV4OData['entitySets']>(name: T) {
    const instance = SapV4.getInstance()
    return instance.entitySet<T>(name)
  }
  private constructor(opts?: TODataOptions) {
    super("sapV4", {...opts, path: "/odata/path/sap-v4"})
  }
}

