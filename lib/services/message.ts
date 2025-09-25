import "server-only";
import prisma from "../prisma";

export async function getMessages(contactId?: string) {
	return prisma.message.findMany({
		orderBy: { createdAt: "asc" },
		where: {
			contactId,
		},
	});
}
