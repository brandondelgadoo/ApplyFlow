// Shared code used by both apps/web and apps/extension.
// Import it with: import { APPLICATION_STATUSES } from "@applyflow/shared";
// schemas/common.ts is left out on purpose: it's only used inside the schemas.

// Lists of allowed values, and a type for each.
export * from "./applications";
export * from "./interviews";
export * from "./answers";
export * from "./profile";

// How complete a user's profile is, for the Profile page and the dashboard checklist.
export * from "./profile-completeness";

// Error codes the website and extension can get back.
export * from "./errors";

// Hiring-order rules for status history. The database triggers enforce the same rules.
export * from "./hiring-order";

// Zod schemas that check data before it's saved.
export * from "./schemas/application";
export * from "./schemas/profile";
export * from "./schemas/settings";
export * from "./schemas/profile-lists";

// The shared function for calling the ApplyFlow API.
export * from "./api-client";

// Cleaned job URLs for duplicate checks.
export * from "./urls";

// The field dictionary for autofill: every form field ApplyFlow knows, how to spot it, and
// what autofill does with it. See the top of field-dictionary.ts to add a field or keyword.
export * from "./field-dictionary";

// Data returned by the API.
export * from "./settings";
export * from "./profile-data";

// The database's tables and columns, written by `pnpm db:types`. Never edit it by hand.
// Only Database is exported; the file's other helpers (Tables, Json…) stay internal.
export type { Database } from "./database.types";
