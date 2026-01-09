import { StatusCFDI } from '@/interfaces';
import { CircleX, FileCodeCorner } from 'lucide-react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { currencyFormat } from '@/utils';

interface Props {
	invalidXMl: StatusCFDI[];

	statusCfdis: StatusCFDI[];
}
export const GridCFDI = ({ invalidXMl, statusCfdis }: Props) => {
	return (
		<>
			{/* XML inválidos */}
			{invalidXMl.length > 0 && (
				<section className="space-y-4">
					<div className="flex items-center gap-2 text-red-400">
						<CircleX className="h-5 w-5" />
						<h3 className="text-xl font-semibold">XML no válidos</h3>
					</div>

					<div className="space-y-3">
						{invalidXMl.map((cfdi, index) => (
							<div
								key={index}
								className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 animate-in fade-in zoom-in-95"
							>
								<p className="text-sm text-gray-300">
									<span className="font-medium text-white">Archivo:</span>{' '}
									{cfdi.fileName.replace('.xml', '')}
								</p>

								<p className="text-sm text-red-400 mt-1">
									<span className="font-medium">Error:</span> {cfdi.message}
								</p>
							</div>
						))}
					</div>
				</section>
			)}

			{/* XML válidos */}
			{statusCfdis.length > 0 && (
				<section className="space-y-4">
					<div className="flex items-center gap-2 text-blue-400">
						<FileCodeCorner className="h-5 w-5" />
						<h3 className="text-xl font-semibold">Estatus CFDI</h3>
					</div>

					<div className="space-y-4">
						{statusCfdis.map((cfdi, index) => (
							<div
								key={index}
								className="rounded-lg border border-white/10 bg-white/5 p-4 space-y-2 animate-in fade-in zoom-in-95"
							>
								<p className="text-sm text-gray-300">
									<span className="font-medium text-white">Archivo:</span>{' '}
									{cfdi.fileName.replace('.xml', '')}
								</p>

								<p className="text-sm">
									<span className="text-gray-400">Código:</span>{' '}
									<span className="font-medium">{cfdi.codigoEstatus}</span>
								</p>

								<div className="flex items-center gap-2">
									<span className="text-gray-400 text-sm">Estado:</span>
									<Badge
										className={cn('px-2 py-0.5 text-xs', {
											'bg-teal-500': cfdi.estado === 'Vigente',
											'bg-yellow-400 text-black': cfdi.estado === 'No Encontrado',
											'bg-red-500': cfdi.estado === 'Cancelado',
										})}
									>
										{cfdi.estado}
									</Badge>
								</div>

								<p className="text-sm">
									<span className="text-gray-400">RFC Emisor: </span>
									<span className="font-medium">{cfdi.rfcEmisor}</span>
								</p>
								<p className="text-sm">
									<span className="text-gray-400">RFC Receptor: </span>
									<span className="font-medium">{cfdi.rfcReceptor}</span>
								</p>
								<p className="text-sm">
									<span className="text-gray-400">Total: </span>
									<span className="font-medium">{currencyFormat(cfdi.total)}</span>
								</p>

								<p className="text-sm">
									<span className="text-gray-400">UUID: </span>
									<span className="font-medium">{cfdi.uuid}</span>
								</p>

								{cfdi.esCancelable !== '' && (
									<p className="text-sm text-gray-400">
										Es cancelable: <span className="text-white">{cfdi.esCancelable}</span>
									</p>
								)}

								{cfdi.estadoCancelacion !== '' && (
									<p className="text-sm text-gray-400">
										Estado de cancelación:{' '}
										<span className="text-white">{cfdi.estadoCancelacion}</span>
									</p>
								)}
							</div>
						))}
					</div>
				</section>
			)}

			{/* No hay datos */}
			{invalidXMl.length === 0 && statusCfdis.length === 0 && (
				<p className="text-gray-400 text-sm text-center">No hay archivos XML validados</p>
			)}
		</>
	);
};
