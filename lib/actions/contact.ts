"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type {
	ContactSchemaType,
	ContactSchemaErrorType,
} from "@/schemas/contactSchema";
import { contactSchema } from "@/schemas/contactSchema";
import { routes } from "@/schemas/routeSchema";
import prisma from "../prisma";
import { z } from "zod";

export async function createEmptyContact() {
	const contact = await prisma.contact.create({
		data: {},
	});

	redirect(routes.contactIdEdit({ contactId: contact.id }));
}

type State = {
	data?: ContactSchemaType;
	errors?: {
		errors: unknown[];
		properties?: Record<string, any>;
	};
};
export async function updateContact(
	contactId: string,
	_prevState: State,
	formData: FormData
) {
	const data = Object.fromEntries(formData);
	const result = contactSchema.safeParse(data);

	if (!result.success) {
		return {
			data: data as ContactSchemaType,
			errors: {
				errors: result.error.issues.map(issue => issue.message),
			},
		};
	}

	await prisma.contact.update({
		data: result.data,
		where: {
			id: contactId,
		},
	});

	redirect(routes.contactId({ contactId }));
}

export async function favoriteContact(contactId: string, isFavorite: boolean) {
	await prisma.contact.update({
		data: {
			favorite: !isFavorite,
		},
		where: {
			id: contactId,
		},
	});
	revalidatePath(routes.home());
}

export async function deleteContact(contactId: string) {
	await prisma.contact.delete({
		where: {
			id: contactId,
		},
	});
	redirect(routes.home());
}
