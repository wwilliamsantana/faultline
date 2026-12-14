import { catalogSchema } from "../../features/challenges/schema";
import discount from "./bug-001.json";

export const challenges = catalogSchema.parse([discount]);
