import { catalogSchema } from "../../features/challenges/schema";
import bug1 from "./bug-001.json";
import bug2 from "./bug-002.json";
import bug3 from "./bug-003.json";
import bug4 from "./bug-004.json";
import bug5 from "./bug-005.json";
import bug6 from "./bug-006.json";
import bug7 from "./bug-007.json";
import bug8 from "./bug-008.json";
import bug9 from "./bug-009.json";
import bug10 from "./bug-010.json";

export const challenges = catalogSchema.parse([
  bug1, bug2, bug3, bug4, bug5, bug6, bug7, bug8, bug9, bug10,
]);
