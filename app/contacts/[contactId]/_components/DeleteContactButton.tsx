"use client";

import SubmitButton from "@/components/ui/submitBtn";
import { deleteContact } from "@/lib/actions/contact";
import React, { useTransition } from "react";

export default function DeleteContactButton({
	contactId,
}: {
	contactId: string;
}) {
	const deleteContactById = deleteContact.bind(null, contactId);
	const [, startTransition] = useTransition();

	return (
		<form
			action={deleteContactById}
			onSubmit={e => {
				e.preventDefault();
				const response = confirm(
					"Please confirm you want to delete this record."
				);
				if (response) {
					startTransition(async () => {
						await deleteContactById();
					});
				}
			}}
		>
			<SubmitButton theme="destroy">Delete</SubmitButton>
		</form>
	);
}
