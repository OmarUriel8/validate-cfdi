'use server';

import type { JsonComptobante, SatResponse, StatusCFDI } from '@/interfaces';
import { buildSoapBody } from '@/utils';
import { XMLParser, XMLValidator } from 'fast-xml-parser';

export const verifictCFDI = async (files: File[]): Promise<StatusCFDI[]> => {
	return await Promise.all(
		files.map((file) => {
			return validCFDI(file);
		})
	);
};

export const validCFDI = async (file: File) => {
	const parser = new XMLParser({
		ignoreAttributes: false,
		attributeNamePrefix: '@_',
	});

	let fileName = file.name;
	try {
		// ? validaciones del archivo
		if (!file.name.toLowerCase().endsWith('.xml')) {
			throw new Error('El archivo no es XML');
		}

		// ? convertir xml a string
		const xmlString = await file.text();

		if (!xmlString.trim().startsWith('<')) {
			throw new Error('Contenido no es XML');
		}

		const validation = XMLValidator.validate(xmlString);

		if (validation !== true) {
			throw new Error('XML mal formado');
		}

		// ? convercion de xml a json
		const json: JsonComptobante = parser.parse(xmlString);

		if (!json['cfdi:Comprobante']) {
			throw new Error('No es un CFDI válido');
		}

		// ? obtencion de datos del xml
		const comprobante = json['cfdi:Comprobante'];

		const rfcEmisor = comprobante['cfdi:Emisor']['@_Rfc'];
		const rfcReceptor = comprobante['cfdi:Receptor']['@_Rfc'];
		const total = Number(comprobante['@_Total']).toFixed(6);

		const timbre = comprobante['cfdi:Complemento']['tfd:TimbreFiscalDigital'];

		if (!timbre?.['@_UUID']) {
			throw new Error('CFDI sin timbre fiscal');
		}

		const uuid = timbre['@_UUID'];

		//? creacion del body para peticion soap
		const soapBody = buildSoapBody({
			rfcEmisor,
			rfcReceptor,
			total: Number(total).toFixed(6),
			uuid,
		});

		// ? fetch a  servicio SAT
		const res = await fetch(
			'https://consultaqr.facturaelectronica.sat.gob.mx/ConsultaCFDIService.svc',
			{
				method: 'POST',
				headers: {
					'Content-Type': 'text/xml;charset="utf-8"',
					Accept: 'text/xml',
					SOAPAction: 'http://tempuri.org/IConsultaCFDIService/Consulta',
					'User-Agent': 'Mozilla/5.0',
				},
				body: soapBody,
			}
		);

		if (!res.ok) {
			const error = await res.json().catch(() => null);
			throw new Error(error);
		}

		// ? lectura de respuesta
		const data = await res?.text();

		const jsonResponse: SatResponse = parser.parse(data!);
		const consulta = jsonResponse['s:Envelope']['s:Body'].ConsultaResponse.ConsultaResult;

		// ? return
		return {
			ok: true,
			message: '',
			codigoEstatus: consulta['a:CodigoEstatus'],
			esCancelable: consulta['a:EsCancelable'],
			estado: consulta['a:Estado'],
			estadoCancelacion: consulta['a:EstatusCancelacion'],
			fileName,
			rfcEmisor,
			rfcReceptor,
			total: Number(total),
			uuid,
		};
	} catch (error: any) {
		console.log(error);
		return {
			ok: false,
			codigoEstatus: '',
			esCancelable: '',
			estado: '',
			estadoCancelacion: '',
			message: error.message,
			fileName,
			rfcEmisor: '',
			rfcReceptor: '',
			total: 0,
			uuid: '',
		};
	}
};
