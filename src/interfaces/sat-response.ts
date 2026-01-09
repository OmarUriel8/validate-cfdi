export interface SatResponse {
	's:Envelope': SEnvelope;
}

export interface SEnvelope {
	's:Body': SBody;
	'@_xmlns:s': string;
}

export interface SBody {
	ConsultaResponse: ConsultaResponse;
}

export interface ConsultaResponse {
	ConsultaResult: ConsultaResult;
	'@_xmlns': string;
}

export interface ConsultaResult {
	'a:CodigoEstatus': string;
	'a:EsCancelable': string;
	'a:Estado': string;
	'a:EstatusCancelacion': string;
	'a:ValidacionEFOS': number;
	'@_xmlns:a': string;
	'@_xmlns:i': string;
}
