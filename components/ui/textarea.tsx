import React from "react";

type Props = {
	errors?: string[];
	name: string;
};

export default function TextArea({
	errors,
	name,
	...otherProps
}: Props & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
	return (
		<div>
			<textarea
				id={name}
				name={name}
				className={errors ? "outline-2 outline-destroy" : "outline-1"}
				aria-describedby="error"
				{...otherProps}
			/>
			{errors && <span className="text-destroy">{errors[0]}</span>}
		</div>
	);
}
