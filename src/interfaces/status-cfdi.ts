export interface StatusCFDI {
	ok: boolean;
	codigoEstatus: string;
	esCancelable: string;
	estado: string;
	estadoCancelacion: string;
	message: any;
	fileName: string;
	rfcEmisor: string;
	rfcReceptor: string;
	total: number;
	uuid: string;
}
