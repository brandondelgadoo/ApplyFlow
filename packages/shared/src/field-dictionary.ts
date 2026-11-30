// The field dictionary for autofill: every form field ApplyFlow knows, the words that point
// to each one, and what autofill does with it. Field detection uses it to turn a label like
// "Legal First Name *" into FIRST_NAME, and autofill reads each field's behavior from here
// instead of having it written into its own code. The matching itself is done by normalizeClue
// and matchField, at the bottom of this file.
//
// To add a field: add its name to FIELD_TYPES, then give it an entry in FIELD_DICTIONARY.
// TypeScript shows an error until both are done.
// To add a keyword: add it to the field's keywords, written the way forms write it
// (e.g. "e-mail", "first name"). Capitals and punctuation don't matter: keywords are cleaned
// the same way as labels. Each keyword can only belong to one field; a test checks this.

// What autofill does with a field. The extension shows each one as a color.
// "fill": filled in automatically (green).
// "review": filled in, but flagged for the user to check before submitting (yellow).
// "needs_you": never filled in; the user answers it themselves (blue).
export const FIELD_BEHAVIORS = ["fill", "review", "needs_you"] as const;

// A type that only allows one of the behaviors above, e.g. "review".
export type FieldBehavior = (typeof FIELD_BEHAVIORS)[number];

// Every form field ApplyFlow knows, grouped by behavior. The order also breaks ties: when two
// fields match a label equally well, matchField picks the one listed first.
export const FIELD_TYPES = [
  // fill
  "FIRST_NAME",
  "LAST_NAME",
  "FULL_NAME",
  "PREFERRED_FIRST_NAME",
  "EMAIL",
  "PHONE",
  "ADDRESS_STREET",
  "ADDRESS_CITY",
  "ADDRESS_STATE",
  "ADDRESS_ZIP",
  "ADDRESS_COUNTRY",
  "LINKEDIN",
  "GITHUB",
  "PORTFOLIO",
  "SCHOOL",
  "DEGREE",
  "MAJOR",
  "GRADUATION_DATE",
  "CURRENT_COMPANY",
  "CURRENT_TITLE",
  "IS_18_OR_OLDER",
  // review
  "GPA",
  "WORK_AUTHORIZATION",
  "SPONSORSHIP",
  "RELOCATION",
  "START_DATE",
  "WORK_SETUP",
  // needs_you. The sensitive fields (demographic questions, agreement checkboxes, SSN and
  // date of birth) are listed on purpose: recognizing them is how autofill knows to leave them
  // alone and point them out to the user, instead of missing them.
  "SALARY",
  "RESUME_UPLOAD",
  "GENDER",
  "RACE_ETHNICITY",
  "VETERAN_STATUS",
  "DISABILITY_STATUS",
  "AGREEMENT",
  "HOW_DID_YOU_HEAR",
  "WORKED_HERE_BEFORE",
  "SSN",
  "DATE_OF_BIRTH",
] as const;

// A type that only allows one of the field types above, e.g. "FIRST_NAME".
export type FieldType = (typeof FIELD_TYPES)[number];

// What the dictionary knows about one field.
export type FieldDefinition = {
  // Words and phrases that point to this field on a form, e.g. "given name" for FIRST_NAME.
  keywords: readonly string[];
  // What autofill does with this field.
  behavior: FieldBehavior;
  // The HTML autocomplete value that means exactly this field, e.g. "given-name". Many forms
  // put it on their inputs (<input autocomplete="given-name">), so it's another way to spot
  // the field. Left out where no value means exactly this field: the standard's "url", for
  // example, doesn't say whether a link is a LinkedIn, a GitHub or a portfolio.
  autocomplete?: string;
};

// One entry for every field in FIELD_TYPES. Typing it as a Record of every field type makes
// TypeScript show an error if a field is missing or misspelled.
export const FIELD_DICTIONARY: Record<FieldType, FieldDefinition> = {
  FIRST_NAME: {
    keywords: ["first name", "given name", "firstname", "fname", "forename"],
    behavior: "fill",
    autocomplete: "given-name",
  },
  LAST_NAME: {
    keywords: ["last name", "family name", "surname", "lastname", "lname"],
    behavior: "fill",
    autocomplete: "family-name",
  },
  FULL_NAME: {
    // "first and last name" is listed so that label counts as the full name, not the last name.
    keywords: ["full name", "name", "legal name", "first and last name"],
    behavior: "fill",
    autocomplete: "name",
  },
  PREFERRED_FIRST_NAME: {
    keywords: ["preferred first name", "preferred name", "nickname", "chosen name"],
    behavior: "fill",
    autocomplete: "nickname",
  },
  EMAIL: {
    keywords: ["email", "e-mail", "email address", "e-mail address"],
    behavior: "fill",
    autocomplete: "email",
  },
  PHONE: {
    keywords: [
      "phone",
      "phone number",
      "telephone",
      "mobile",
      "mobile number",
      "mobile phone",
      "cell phone",
    ],
    behavior: "fill",
    autocomplete: "tel",
  },
  ADDRESS_STREET: {
    // Not plain "address": it would also match "Address line 2", which isn't the street.
    keywords: [
      "street address",
      "street",
      "address line 1",
      "home address",
      "mailing address",
      "current address",
    ],
    behavior: "fill",
    autocomplete: "street-address",
  },
  ADDRESS_CITY: {
    keywords: ["city", "town", "current city", "current location"],
    behavior: "fill",
    autocomplete: "address-level2",
  },
  ADDRESS_STATE: {
    keywords: ["state", "province", "state or province"],
    behavior: "fill",
    autocomplete: "address-level1",
  },
  ADDRESS_ZIP: {
    keywords: ["zip", "zip code", "zipcode", "postal code", "postcode"],
    behavior: "fill",
    autocomplete: "postal-code",
  },
  ADDRESS_COUNTRY: {
    keywords: ["country", "country of residence", "current country"],
    behavior: "fill",
    autocomplete: "country-name",
  },
  LINKEDIN: {
    keywords: ["linkedin", "linkedin profile", "linkedin url"],
    behavior: "fill",
  },
  GITHUB: {
    keywords: ["github", "github profile", "github url"],
    behavior: "fill",
  },
  PORTFOLIO: {
    keywords: [
      "portfolio",
      "portfolio url",
      "portfolio website",
      "personal website",
      "website",
      "personal site",
    ],
    behavior: "fill",
  },
  SCHOOL: {
    keywords: ["school", "school name", "university", "college", "institution"],
    behavior: "fill",
  },
  DEGREE: {
    keywords: ["degree", "degree type", "highest degree", "level of education", "education level"],
    behavior: "fill",
  },
  MAJOR: {
    keywords: ["major", "field of study", "area of study", "discipline", "concentration"],
    behavior: "fill",
  },
  GRADUATION_DATE: {
    keywords: [
      "graduation date",
      "graduation",
      "expected graduation",
      "graduation year",
      "date of graduation",
      "grad date",
    ],
    behavior: "fill",
  },
  CURRENT_COMPANY: {
    // Not plain "company" or "employer": they also appear in "Why this company?" and
    // "Previous employer", which aren't asking for the current company.
    keywords: [
      "current company",
      "company name",
      "current employer",
      "employer name",
      "most recent employer",
    ],
    behavior: "fill",
    autocomplete: "organization",
  },
  CURRENT_TITLE: {
    // Not plain "title" or "position": "Title" can mean Mr or Ms, and "What position are you
    // applying for?" isn't asking for the current job.
    keywords: [
      "current title",
      "job title",
      "current job title",
      "current position",
      "current role",
    ],
    behavior: "fill",
    autocomplete: "organization-title",
  },
  IS_18_OR_OLDER: {
    keywords: ["18 years", "18 or older", "at least 18", "over 18", "age of 18", "legal age"],
    behavior: "fill",
  },
  GPA: {
    // Some people choose not to share their GPA.
    // "major gpa" is listed so that label counts as a GPA, not a major.
    keywords: ["gpa", "g.p.a.", "grade point average", "cumulative gpa", "major gpa"],
    behavior: "review",
  },
  WORK_AUTHORIZATION: {
    // A wrong answer is costly. "citizenship" is listed so "Country of citizenship" is
    // flagged for the user instead of being filled in with the country they live in.
    keywords: [
      "work authorization",
      "authorized to work",
      "legally authorized",
      "eligible to work",
      "legally eligible",
      "right to work",
      "work permit",
      "employment eligibility",
      "citizenship",
      "citizen",
    ],
    behavior: "review",
  },
  SPONSORSHIP: {
    // A wrong answer is costly.
    keywords: [
      "sponsorship",
      "visa sponsorship",
      "require sponsorship",
      "sponsor",
      "employment visa",
    ],
    behavior: "review",
  },
  RELOCATION: {
    // The answer depends on where the job is.
    keywords: [
      "relocation",
      "relocate",
      "willing to relocate",
      "open to relocation",
      "relocating",
      "willing to move",
    ],
    behavior: "review",
  },
  START_DATE: {
    // The answer differs between internships and full-time jobs.
    keywords: [
      "start date",
      "earliest start date",
      "available to start",
      "when can you start",
      "date available",
      "availability",
      "notice period",
    ],
    behavior: "review",
  },
  WORK_SETUP: {
    // The answer depends on the job.
    keywords: [
      "work setup",
      "work arrangement",
      "work model",
      "remote",
      "hybrid",
      "onsite",
      "on-site",
      "in-office",
      "commute",
    ],
    behavior: "review",
  },
  SALARY: {
    // The right number changes with each role and city.
    keywords: [
      "salary",
      "salary expectations",
      "desired salary",
      "expected salary",
      "compensation",
      "pay",
      "hourly rate",
    ],
    behavior: "needs_you",
  },
  RESUME_UPLOAD: {
    // The user attaches the file themselves. Both spellings of résumé are listed, since
    // é and e are different letters.
    keywords: ["resume", "résumé", "cv", "curriculum vitae"],
    behavior: "needs_you",
  },
  GENDER: {
    // Demographic questions are never filled by default.
    keywords: ["gender", "gender identity", "sex", "transgender", "sexual orientation"],
    behavior: "needs_you",
    autocomplete: "sex",
  },
  RACE_ETHNICITY: {
    keywords: ["race", "ethnicity", "ethnic", "racial", "hispanic", "latino"],
    behavior: "needs_you",
  },
  VETERAN_STATUS: {
    keywords: [
      "veteran",
      "veteran status",
      "protected veteran",
      "military",
      "military service",
      "armed forces",
    ],
    behavior: "needs_you",
  },
  DISABILITY_STATUS: {
    keywords: ["disability", "disability status", "disabled", "reasonable accommodation"],
    behavior: "needs_you",
  },
  AGREEMENT: {
    // Certify and accept-terms checkboxes are the applicant's own confirmation.
    keywords: [
      "agree",
      "certify",
      "acknowledge",
      "consent",
      "attest",
      "terms and conditions",
      "privacy policy",
      "accept the terms",
      "i understand",
    ],
    behavior: "needs_you",
  },
  HOW_DID_YOU_HEAR: {
    // Different for every company.
    keywords: [
      "how did you hear",
      "where did you hear",
      "hear about",
      "how did you find",
      "where did you find",
      "how did you learn",
      "referral",
      "referred",
      "referrer",
    ],
    behavior: "needs_you",
  },
  WORKED_HERE_BEFORE: {
    // Different for every company.
    keywords: [
      "worked here",
      "worked for",
      "worked at",
      "previously worked",
      "previously employed",
      "been employed",
      "former employee",
    ],
    behavior: "needs_you",
  },
  SSN: {
    // Never stored and never filled, for privacy.
    keywords: [
      "social security number",
      "social security",
      "ssn",
      "social insurance number",
      "national insurance number",
    ],
    behavior: "needs_you",
  },
  DATE_OF_BIRTH: {
    // Never stored and never filled, for privacy.
    keywords: ["date of birth", "birth date", "birthdate", "birthday", "dob", "age"],
    behavior: "needs_you",
    autocomplete: "bday",
  },
};

// Cleans a piece of text from a form (a label, a placeholder, an input's name) so it can be
// compared with the keywords: lowercase, then every run of characters that aren't letters or
// digits, spaces included, becomes a single space, which also collapses repeated spaces.
// "Legal First Name *" → "legal first name", "E-mail Address:" → "e mail address".
// \p{L} is any letter and \p{N} any number character, in any alphabet, so "Prénom" keeps its é.
// The u flag at the end is what makes \p{...} work.
const NOT_LETTER_OR_DIGIT = /[^\p{L}\p{N}]+/gu;

export function normalizeClue(text: string): string {
  return text.toLowerCase().replace(NOT_LETTER_OR_DIGIT, " ").trim();
}

// Every keyword, cleaned with normalizeClue when this file loads, next to its field.
// Labels are cleaned before they're matched, so keywords have to be cleaned the same way:
// otherwise the keyword "e-mail" would never match the label "E-mail", which cleans to "e mail".
// Built in FIELD_TYPES order, which matchField relies on to break ties.
const CLEANED_KEYWORDS = FIELD_TYPES.flatMap((field) =>
  FIELD_DICTIONARY[field].keywords.map((keyword) => ({ field, keyword: normalizeClue(keyword) })),
);

// What matchField returns: the field a clue points to, and how closely it matched.
// "full": the clue is exactly one of the field's keywords, e.g. "first name".
// "partial": a keyword is inside a longer clue as whole words, e.g. "first name" in
// "legal first name". Field detection uses this to decide how sure it is.
export type FieldMatch = { field: FieldType; match: "full" | "partial" };

// Finds the field a clue points to, or null if none does. The clue must already be cleaned
// with normalizeClue: field detection cleans each clue first, then calls this.
//
// When more than one keyword fits:
// 1. A full match beats any partial one.
// 2. Among partial matches, the longest keyword (in characters) wins, since it's the most
//    specific: "preferred first name" beats "first name", and "company name" beats "name".
// 3. If two fields still tie, the one listed first in FIELD_TYPES wins, so the same clue
//    always gives the same answer.
export function matchField(clue: string): FieldMatch | null {
  if (clue === "") return null;

  // A space on each side, so a keyword only counts as whole words: " state " is inside
  // " what state do you live in " but not inside " united states ".
  const paddedClue = ` ${clue} `;
  let bestField: FieldType | null = null;
  let bestLength = 0;

  for (const { field, keyword } of CLEANED_KEYWORDS) {
    // Rule 1. No two fields share a keyword (a test checks this), so no other field can be a
    // full match too, and there's no need to keep looking.
    if (keyword === clue) return { field, match: "full" };

    // Rules 2 and 3. Only a longer keyword replaces the best one so far, so on a tie the field
    // that came first in FIELD_TYPES keeps it.
    if (keyword.length > bestLength && paddedClue.includes(` ${keyword} `)) {
      bestField = field;
      bestLength = keyword.length;
    }
  }

  return bestField === null ? null : { field: bestField, match: "partial" };
}
