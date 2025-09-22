import { inngest } from "./client";
import prisma from "@/lib/prisma";
export const syncUserCreation = inngest.createFunction(
    { id: "sync-user-create" },
    { event: "cleark/user.created" },
    async ({ event }) => {
        const { data } = event
        await prisma.user.create({
            data: {
                id: data.id,
                email: data.email_address[0].email_address,
                name: `${data.first_name} ${data.last_name}`,
                image: data.image_url
            }
        });
    },
);

// update
export const syncUserUpdation = inngest.createFunction(
    { id: "sync-user-update" },
    { event: "cleark/user.updated" },
    async ({ event }) => {
        const { data } = event
        await prisma.user.update({
            where: {
                id: data.id,
            },
            data: {
                email: data.email_address[0].email_address,
                name: `${data.first_name} ${data.last_name}`,
                image: data.image_url
            }
        });
    },
);


// delete
export const syncUserDeletion = inngest.createFunction(
    { id: "sync-user-delete" },
    { event: "cleark/user.deleted" },
    async ({ event }) => {
        const { data } = event
        await prisma.user.delete({
            where: {
                id: data.id,
            },

        });
    },
);