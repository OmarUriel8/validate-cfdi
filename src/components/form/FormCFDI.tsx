'use client';
import { Upload } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import {
	Button,
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
	Input,
	GridCFDI,
} from '@/components';
import { verifictCFDI } from '@/actions';
import { StatusCFDI } from '@/interfaces';

export const FormCFDI = () => {
	const fileInputRef = useRef<HTMLInputElement | null>(null);

	const [dragActive, setDragActive] = useState(false);
	const [files, setFiles] = useState<File[]>([]);
	const [statusCfdis, setstatusCfdis] = useState<StatusCFDI[]>([]);
	const [invalidXMl, setInvalidXMl] = useState<StatusCFDI[]>([]);

	const handleDrag = (e: React.DragEvent) => {
		e.preventDefault();
		e.stopPropagation();
		if (e.type === 'dragenter' || e.type === 'dragover') {
			setDragActive(true);
		} else if (e.type === 'dragleave') {
			setDragActive(false);
		}
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(false);
		const files = e.dataTransfer.files;

		if (!files) return;

		setFiles((prev) => [...prev, ...Array.from(files)]);
	};

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const selectedFiles = e.target.files;
		if (!selectedFiles) return;

		setFiles((prev) => {
			const existingNames = new Set(prev.map((f) => f.name));
			const newFiles = Array.from(selectedFiles).filter(
				(f) => !existingNames.has(f.name)
			);
			return [...prev, ...newFiles];
		});
	};

	const handlerSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (files.length === 0) return;

		const resp = await verifictCFDI(files);

		setInvalidXMl(resp.filter((r) => !r.ok));
		setstatusCfdis(resp.filter((r) => r.ok));
		setFiles([]);
		if (fileInputRef.current) {
			fileInputRef.current.value = '';
		}
	};

	return (
		<form
			className="grid grid-cols-1 lg:grid-cols-2 gap-8  p-8 bg-slate-800"
			onSubmit={handlerSubmit}
		>
			{/* // ? Drag & Drop Zone */}
			<div className="flex flex-col gap-8">
				<div
					className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${
						dragActive
							? 'border-blue-400 bg-blue-50'
							: 'border-slate-300 hover:border-slate-400'
					}`}
					onDragEnter={handleDrag}
					onDragLeave={handleDrag}
					onDragOver={handleDrag}
					onDrop={handleDrop}
				>
					<Input
						ref={fileInputRef}
						type="file"
						multiple
						accept="application/xml"
						className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
						onChange={handleFileChange}
					/>
					<div className="space-y-4">
						<Upload className="mx-auto h-12 w-12 text-slate-100" />
						<div>
							<p className="text-lg font-medium text-slate-100">
								Arrastra las imágenes aquí
							</p>
							<p className="text-sm text-slate-300">o haz clic para buscar</p>
						</div>
						<p className="text-xs text-slate-400">XML hasta 10MB cada uno</p>
						<p className="text-sm text-slate-100">
							{files.length === 0 ? (
								<span>No hay XML cargados</span>
							) : (
								<span>Total de XML cargados {files.length}</span>
							)}
						</p>
					</div>
				</div>

				<div>
					<Button className="text-white bg-blue-500 hover:bg-blue-600" type="submit">
						Validar
					</Button>
				</div>
			</div>

			{/* // ? Results */}
			<Card className="bg-transparent text-white border border-white/10 shadow-lg">
				<CardHeader className="pb-4">
					<CardTitle className="text-2xl font-semibold tracking-tight">
						Resultados
					</CardTitle>
					<CardDescription className="text-gray-400">
						Estado de tus archivos XML
					</CardDescription>
				</CardHeader>

				<CardContent className="space-y-8">
					<GridCFDI invalidXMl={invalidXMl} statusCfdis={statusCfdis} />
				</CardContent>
			</Card>
		</form>
	);
};
