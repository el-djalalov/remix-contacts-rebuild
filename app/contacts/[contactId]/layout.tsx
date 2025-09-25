import MessageBox from "@/components/messageBox/MessageBox";
import { getContact } from "@/lib/services/contact";
import { routes } from "@/schemas/routeSchema";
import { Metadata } from "next";
import React from "react";

type LayoutProps = {
	children: React.ReactNode;
	params: Promise<unknown>;
};

export async function generateMetadata({
	params,
}: LayoutProps): Promise<Metadata> {
	const { contactId } = routes.contactId.$parseParams(await params);
	const contact = await getContact(contactId);

	return contact && contact.first && contact.last
		? {
				description: `Contact details for ${contact.first} ${contact.last}`,
				title: `${contact.first} ${contact.last}`,
		  }
		: {
				description: "Contact details for an unnamed contact",
				title: "Unnamed Contact",
		  };
}

export default async function ContactsLayout({
	children,
	params,
}: LayoutProps) {
	const { contactId } = routes.contactId.$parseParams(await params);

	return (
		<>
			{children}
			<div className="fixed bottom-0 right-8 ml-8">
				<MessageBox contactId={contactId} />
			</div>
		</>
	);
}
