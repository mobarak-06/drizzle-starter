import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { db } from "./db";
import { userTable } from "./db/schema/users";
import { date } from "drizzle-orm/cockroach-core";
import { eq } from "drizzle-orm";

export const app = express();

const corsOptions = {
  origin: ["http://localhost:3000"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// get all users
app.get("/api/users", async (_req: Request, res: Response) => {
  const users = await db.select().from(userTable);
  res.status(200).json({
    success: true,
    message: "Users retrieved Successfully",
    data: users,
  });
});

// post user
app.post("/api/users", async (req: Request, res: Response) => {
	const user = await db.insert(userTable).values(req.body).returning();
   res.status(201).json({
     success: true,
     message: "Users insert Successfully",
     data: user,
   });
});


// single user
app.get("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const [user] = await db.select().from(userTable).where(eq(userTable.id, id));

	if (!user) {
		res.status(404).json({ success: false, message: "User Not Found" })
		return 
	}

  res.status(200).json({
    success: true,
    message: "Users retrieved Successfully",
    data: user,
  });
});













app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "PH",
  });
});
