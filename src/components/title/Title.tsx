interface Props {
	title: string;
	subtitle?: string;
}
export const Title = ({ title, subtitle }: Props) => {
	return (
		<div className="p-6">
			<h1 className="text-3xl text-white font-bold mb-2">{title}</h1>
			{subtitle && <p className=" text-gray-400">{subtitle}</p>}
		</div>
	);
};
