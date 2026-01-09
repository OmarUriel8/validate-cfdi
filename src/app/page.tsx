export const revalidate = 0;
import { FormCFDI, Title } from '@/components';

export default function Home() {
	return (
		<>
			<Title
				title="Verifica tus facturas"
				subtitle="Sube los archivos que quieres verificar ante el SAT"
			/>

			<FormCFDI />
		</>
	);
}
