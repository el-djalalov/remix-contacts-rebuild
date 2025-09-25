"use client";

import React, { startTransition } from "react";
import SubmitButton from "./submitBtn";
import { createEmptyContact } from "@/lib/actions/contact";

export default function NewContactButton() {
	return (
		<form
			action={createEmptyContact}
			onSubmit={e => {
				e.preventDefault();
				startTransition(async () => {
					await createEmptyContact();
				});
			}}
		>
			<SubmitButton type="submit" theme="secondary">
				New
			</SubmitButton>
		</form>
	);
}
