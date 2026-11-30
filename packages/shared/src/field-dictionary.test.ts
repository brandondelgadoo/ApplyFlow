// Tests for the field dictionary. These check the dictionary itself, so a missing entry,
// a keyword listed twice or a sensitive field set to be filled is caught before field
// detection or autofill ever use it.
import { describe, expect, it } from "vitest";
import { FIELD_BEHAVIORS, FIELD_DICTIONARY, FIELD_TYPES, type FieldType } from "./field-dictionary";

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
  // each keyword may appear only once in the whole dictionary. A failure names the keyword
  // and both fields.
  it("lists each keyword only once", () => {
    const fieldOfKeyword = new Map<string, FieldType>();
    const repeats: string[] = [];

    for (const field of FIELD_TYPES) {
      for (const keyword of FIELD_DICTIONARY[field].keywords) {
        const firstField = fieldOfKeyword.get(keyword);
        if (firstField === undefined) fieldOfKeyword.set(keyword, field);
        else repeats.push(`"${keyword}" is under ${firstField} and ${field}`);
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
