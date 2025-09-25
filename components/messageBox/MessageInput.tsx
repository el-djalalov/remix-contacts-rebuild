"use client";

import React, {
	startTransition,
	useActionState,
	useEffect,
	useRef,
	useState,
} from "react";
import toast from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";
import { submitMessage } from "@/lib/actions/message";
import { OptimisticMessage } from "./Messages";
import Button from "../ui/button";
import { Input } from "../ui/input";

type Props = {
	contactId: string;
	userId: string;
	addOptimisticMessage: (_message: OptimisticMessage) => void;
};

export default function MessageInput({
	userId,
	addOptimisticMessage,
	contactId,
}: Props) {
	const [state, submitMessageAction] = useActionState(submitMessage, {
		success: false,
	});

	const [defaultValue, setDefaultValue] = useState(state.content);
	const formRef = useRef<HTMLFormElement>(null);

	useEffect(() => {
		if (state.error) {
			toast.error(state.error);
		}

		if (state.content) {
			setDefaultValue(state.content);
		}
	}, [state.content, state.error, state.timestamp]);

	const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setDefaultValue("");
		startTransition(async () => {
			addOptimisticMessage({
				contactId,
				content: e.currentTarget.content.value,
				createdAt: new Date(),
				createdById: userId,
				id: uuidv4(),
			});
			submitMessageAction(new FormData(e.currentTarget));
			formRef.current?.reset();
		});
	};

	return (
		<>
			<form
				ref={formRef}
				onSubmit={onSubmit}
				action={submitMessageAction}
				className="flex-row items-end gap-2 p-3"
			>
				<Input
					autoComplete="off"
					defaultValue={defaultValue}
					required
					minLength={1}
					name="content"
					className="italic shadow-none hover:shadow-none"
					placeholder="Type a message..."
				/>
				<Input type="hidden" name="contactId" value={contactId} />
				<Button type="submit">Send</Button>
			</form>
		</>
	);
}
