import { PrismaClient } from "./generated/prisma/client.js";
const client = new PrismaClient();
async function createUser() {
    client.user.create({
        data: {
            username: "Harkirat",
            password: "1231231",
            age: 21,
            city: "Punjab"
        }
    });
}
createUser();
//# sourceMappingURL=index.js.map