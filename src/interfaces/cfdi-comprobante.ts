export interface JsonComptobante {
	'?xml': XML;
	'cfdi:Comprobante': CFDIComprobante;
}
export interface XML {
	'@_version': string;
	'@_encoding': string;
}

export interface CFDIComprobante {
	'cfdi:Emisor': CfdiEmisor;
	'cfdi:Receptor': CfdiReceptor;
	'cfdi:Conceptos': CfdiConceptos;
	'cfdi:Impuestos': CFDIComprobanteCfdiImpuestos;
	'cfdi:Complemento': CfdiComplemento;
	'@_xsi:schemaLocation': string;
	'@_Version': string;
	'@_Fecha': Date;
	'@_Sello': string;
	'@_FormaPago': string;
	'@_NoCertificado': string;
	'@_Certificado': string;
	'@_SubTotal': string;
	'@_Moneda': string;
	'@_Total': string;
	'@_TipoDeComprobante': string;
	'@_Exportacion': string;
	'@_MetodoPago': string;
	'@_LugarExpedicion': string;
	'@_xmlns:cfdi': string;
	'@_xmlns:xsi': string;
}

export interface CfdiComplemento {
	'tfd:TimbreFiscalDigital': TfdTimbreFiscalDigital;
}

export interface TfdTimbreFiscalDigital {
	'@_xmlns:tfd': string;
	'@_xsi:schemaLocation': string;
	'@_Version': string;
	'@_UUID': string;
	'@_FechaTimbrado': Date;
	'@_RfcProvCertif': string;
	'@_SelloCFD': string;
	'@_NoCertificadoSAT': string;
	'@_SelloSAT': string;
}

export interface CfdiConceptos {
	'cfdi:Concepto': CfdiConcepto;
}

export interface CfdiConcepto {
	'cfdi:Impuestos': CfdiConceptoCfdiImpuestos;
	'@_ClaveProdServ': string;
	'@_Cantidad': string;
	'@_ClaveUnidad': string;
	'@_Unidad': string;
	'@_Descripcion': string;
	'@_ValorUnitario': string;
	'@_Importe': string;
	'@_ObjetoImp': string;
}

export interface CfdiConceptoCfdiImpuestos {
	'cfdi:Traslados': CfdiTraslados;
}

export interface CfdiTraslados {
	'cfdi:Traslado': CfdiTraslado;
}

export interface CfdiTraslado {
	'@_Base': string;
	'@_Impuesto': string;
	'@_TipoFactor': string;
	'@_TasaOCuota': string;
	'@_Importe': string;
}

export interface CfdiEmisor {
	'@_Rfc': string;
	'@_Nombre': string;
	'@_RegimenFiscal': string;
}

export interface CFDIComprobanteCfdiImpuestos {
	'cfdi:Traslados': CfdiTraslados;
	'@_TotalImpuestosTrasladados': string;
}

export interface CfdiReceptor {
	'@_Rfc': string;
	'@_Nombre': string;
	'@_DomicilioFiscalReceptor': string;
	'@_RegimenFiscalReceptor': string;
	'@_UsoCFDI': string;
}
