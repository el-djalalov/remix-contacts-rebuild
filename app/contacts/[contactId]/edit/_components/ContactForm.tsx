"use client";

import React, { useActionState } from "react";

import type { Contact } from "@prisma/client";
import { routes, useSafeSearchParams } from "@/schemas/routeSchema";
import {
	ContactSchemaErrorType,
	ContactSchemaType,
} from "@/schemas/contactSchema";
import { updateContact } from "@/lib/actions/contact";
import SubmitButton from "@/components/ui/submitBtn";
import LinkButton from "@/components/ui/LinkButton";
import TextArea from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { z } from "zod";

export default function ContactForm({ contact }: { contact: Contact }) {
	const { q } = useSafeSearchParams("home");
	const updateContactById = updateContact.bind(null, contact.id);

	const [state, updateContactAction] = useActionState<
		{ data: ContactSchemaType; errors: { errors: string[] } },
		FormData
	>(updateContactById, {
		data: {
			avatar: contact.avatar,
			first: contact.first,
			last: contact.last,
			notes: contact.notes,
			twitter: contact.twitter,
		},
		errors: { errors: [] },
	});

	console.log(state.errors);

	return (
		<form
			className="flex max-w-[40rem] flex-col @container"
			action={updateContactAction}
		>
			<div className="grid @sm:grid-cols-[1fr_4fr] @sm:gap-4">
				<span className="flex">Name</span>
				<div className="flex gap-4">
					<Input
						errors={state.errors?.errors}
						defaultValue={state.data?.first || undefined}
						aria-label="First name"
						name="first"
						type="text"
						placeholder="First"
					/>
					<Input
						errors={state.errors?.errors}
						aria-label="Last name"
						defaultValue={state.data?.last || undefined}
						name="last"
						placeholder="Last"
						type="text"
					/>
				</div>
				<label htmlFor="twitter">Twitter</label>
				<Input
					errors={state.errors?.errors}
					defaultValue={state.data?.twitter || undefined}
					name="twitter"
					placeholder="@jack"
					type="text"
				/>
				<label htmlFor="avatar">Avatar URL</label>
				<Input
					errors={state.errors?.errors}
					defaultValue={state.data?.avatar || undefined}
					name="avatar"
					placeholder="https://sessionize.com/image/example.jpg"
					type="text"
				/>
				<label htmlFor="notes">Notes</label>
				<TextArea
					errors={state.errors?.errors}
					className="grow"
					defaultValue={state.data?.notes || undefined}
					name="notes"
					rows={6}
				/>
			</div>
			<div className="flex gap-2 self-start @sm:self-end">
				<LinkButton
					theme="secondary"
					href={routes.contactId({
						contactId: contact.id,
						search: q ? { q } : undefined,
					})}
				>
					Cancel
				</LinkButton>
				<SubmitButton theme="primary">Save</SubmitButton>
			</div>
		</form>
	);
}
