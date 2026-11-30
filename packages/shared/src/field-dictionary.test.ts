// Tests for the field dictionary. The first group checks the dictionary itself, so a missing
// entry, a keyword listed twice or a sensitive field set to be filled is caught before field
// detection or autofill ever use it. The rest check normalizeClue and matchField with
// real-looking labels.
import { describe, expect, it } from "vitest";
import {
  FIELD_BEHAVIORS,
  FIELD_DICTIONARY,
  FIELD_TYPES,
  matchField,
  normalizeClue,
  type FieldType,
} from "./field-dictionary";

describe("FIELD_DICTIONARY", () => {
  // Every field needs at least one keyword, or it could never be found on a page, and one of
  // the three behaviors, or autofill wouldn't know what to do with it. The fields come from
  // FIELD_TYPES, so a new field is checked without changing this test.
  it("has keywords and a valid behavior for every field type", () => {
    const broken = FIELD_TYPES.filter((field) => {
      const entry = FIELD_DICTIONARY[field];
      return (
        entry === undefined ||
        entry.keywords.length === 0 ||
        !FIELD_BEHAVIORS.includes(entry.behavior)
      );
    });

    expect(broken).toStrictEqual([]);
  });

  // A keyword listed under two fields would make every label that contains it ambiguous, so
  // each keyword may appear only once in the whole dictionary. Keywords are compared after
  // normalizeClue, the way matchField sees them, so "E-mail" and "e mail" count as the same
  // keyword. A failure names the keyword and both fields.
  it("lists each keyword only once", () => {
    const fieldOfKeyword = new Map<string, FieldType>();
    const repeats: string[] = [];

    for (const field of FIELD_TYPES) {
      for (const keyword of FIELD_DICTIONARY[field].keywords) {
        const cleaned = normalizeClue(keyword);
        const firstField = fieldOfKeyword.get(cleaned);
        if (firstField === undefined) fieldOfKeyword.set(cleaned, field);
        else repeats.push(`"${cleaned}" is under ${firstField} and ${field}`);
      }
    }

    expect(repeats).toStrictEqual([]);
  });

  // The plan's privacy rule: these fields are in the dictionary so they're recognized, and
  // needs_you makes sure autofill never answers them. Listed by hand on purpose, so changing
  // one of them to "fill" or "review" fails this test.
  it("never fills sensitive fields", () => {
    const sensitiveFields: FieldType[] = [
      "SSN",
      "DATE_OF_BIRTH",
      "GENDER",
      "RACE_ETHNICITY",
      "VETERAN_STATUS",
      "DISABILITY_STATUS",
      "AGREEMENT",
      "RESUME_UPLOAD",
      "SALARY",
    ];
    const filled = sensitiveFields.filter(
      (field) => FIELD_DICTIONARY[field].behavior !== "needs_you",
    );

    expect(filled).toStrictEqual([]);
  });
});

describe("normalizeClue", () => {
  // The asterisk that marks a required field isn't part of the label's meaning.
  it("removes asterisks", () => {
    expect(normalizeClue("Legal First Name *")).toBe("legal first name");
  });

  // A colon is removed and a hyphen becomes a space, so "E-mail" and "E mail" clean the same.
  it("removes colons and turns hyphens into spaces", () => {
    expect(normalizeClue("E-mail Address:")).toBe("e mail address");
  });

  // Extra spaces between, before or after words don't change the label.
  it("collapses and trims extra spaces", () => {
    expect(normalizeClue("  given   NAME ")).toBe("given name");
  });

  // Capital letters don't change the label either.
  it("lowercases", () => {
    expect(normalizeClue("FIRST NAME")).toBe("first name");
  });

  // Letters from other languages are letters too, so "é" stays instead of becoming a space.
  it("keeps non-English letters", () => {
    expect(normalizeClue("Prénom")).toBe("prénom");
  });

  // Digits carry meaning ("Address line 2", "Are you 18 or older?"), so they stay.
  it("keeps digits", () => {
    expect(normalizeClue("Address Line 2")).toBe("address line 2");
  });

  // Inputs are often named like first_name, so an underscore separates words like a space.
  it("turns underscores into spaces", () => {
    expect(normalizeClue("first_name")).toBe("first name");
  });

  // Text with no letters or digits cleans to an empty string, which matchField treats as no match.
  it("returns an empty string for text with no letters or digits", () => {
    expect(normalizeClue(" * : ")).toBe("");
  });
});

// Cleans a label with normalizeClue, then matches it: what field detection will do.
function matchLabel(label: string) {
  return matchField(normalizeClue(label));
}

describe("matchField", () => {
  // "first name" is inside the label but isn't the whole label, so it's a partial match.
  // It also beats "name" (FULL_NAME), because the longer keyword wins.
  it("matches 'Legal First Name *' to FIRST_NAME as a partial match", () => {
    expect(matchLabel("Legal First Name *")).toStrictEqual({
      field: "FIRST_NAME",
      match: "partial",
    });
  });

  // The label is exactly a keyword, so it's a full match, and a full match beats the partial
  // match on "name" (FULL_NAME).
  it("matches 'First Name' to FIRST_NAME as a full match", () => {
    expect(matchLabel("First Name")).toStrictEqual({ field: "FIRST_NAME", match: "full" });
  });

  // "preferred first name" is a keyword of its own, so "first name" inside it doesn't win.
  it("matches 'Preferred First Name' to PREFERRED_FIRST_NAME, not FIRST_NAME", () => {
    expect(matchLabel("Preferred First Name")?.field).toBe("PREFERRED_FIRST_NAME");
  });

  // The dictionary writes this keyword "e-mail address"; it's cleaned the same way as the label.
  it("matches 'E-mail address' to EMAIL", () => {
    expect(matchLabel("E-mail address")?.field).toBe("EMAIL");
  });

  it("matches 'Phone Number' to PHONE", () => {
    expect(matchLabel("Phone Number")?.field).toBe("PHONE");
  });

  // "linkedin profile" is inside the label; "url" alone isn't a keyword for any field.
  it("matches 'LinkedIn Profile URL' to LINKEDIN", () => {
    expect(matchLabel("LinkedIn Profile URL")?.field).toBe("LINKEDIN");
  });

  // A long question that names a country: the address fields don't match at all ("state" only
  // counts as a whole word, and "states" isn't it), so the work-authorization keywords win.
  it("matches both wordings of the work authorization question to WORK_AUTHORIZATION", () => {
    expect(matchLabel("Are you legally authorized to work in the United States?")?.field).toBe(
      "WORK_AUTHORIZATION",
    );
    expect(matchLabel("Are you legally authorized to work in the US?")?.field).toBe(
      "WORK_AUTHORIZATION",
    );
  });

  it("matches the sponsorship question to SPONSORSHIP", () => {
    expect(
      matchLabel("Will you now or in the future require sponsorship for employment visa status?")
        ?.field,
    ).toBe("SPONSORSHIP");
  });

  // "Company Name" also contains "name" (FULL_NAME), but "company name" is a full match.
  it("matches 'Current Company' and 'Company Name' to CURRENT_COMPANY, not FULL_NAME", () => {
    expect(matchLabel("Current Company")?.field).toBe("CURRENT_COMPANY");
    expect(matchLabel("Company Name")?.field).toBe("CURRENT_COMPANY");
  });

  it("matches 'How did you hear about this job?' to HOW_DID_YOU_HEAR", () => {
    expect(matchLabel("How did you hear about this job?")?.field).toBe("HOW_DID_YOU_HEAR");
  });

  // A sensitive field has to be recognized before autofill can leave it alone.
  it("matches 'Social Security Number' to SSN", () => {
    expect(matchLabel("Social Security Number")?.field).toBe("SSN");
  });

  // A label for something that isn't a form field ApplyFlow knows, and an empty one.
  it("returns null for 'Search jobs' and for an empty label", () => {
    expect(matchLabel("Search jobs")).toBeNull();
    expect(matchLabel("")).toBeNull();
  });

  // Keywords only count as whole words: "state" is found in "What state do you live in?",
  // but not inside "United States", and "name" isn't found inside "Username".
  it("only matches keywords as whole words", () => {
    expect(matchLabel("What state do you live in?")).toStrictEqual({
      field: "ADDRESS_STATE",
      match: "partial",
    });
    expect(matchLabel("United States")).toBeNull();
    expect(matchLabel("Username")).toBeNull();
  });

  // Among partial matches the longest keyword wins: "preferred first name" beats both
  // "first name" (FIRST_NAME) and "name" (FULL_NAME) here.
  it("picks the longest keyword among partial matches", () => {
    expect(matchLabel("Preferred first name (if different)")).toStrictEqual({
      field: "PREFERRED_FIRST_NAME",
      match: "partial",
    });
  });

  // "email" and "phone" are the same length, so neither is more specific. EMAIL is listed
  // first in FIELD_TYPES, so it wins whichever word comes first in the label.
  it("breaks a tie by the order of FIELD_TYPES", () => {
    expect(matchLabel("Phone or email")).toStrictEqual({ field: "EMAIL", match: "partial" });
    expect(matchLabel("Email or phone")).toStrictEqual({ field: "EMAIL", match: "partial" });
  });

  // The keyword is written "e-mail" in the dictionary. It's only a full match for "E-mail"
  // because keywords go through normalizeClue when the file loads.
  it("matches keywords written with punctuation", () => {
    expect(matchLabel("E-mail")).toStrictEqual({ field: "EMAIL", match: "full" });
  });
});
