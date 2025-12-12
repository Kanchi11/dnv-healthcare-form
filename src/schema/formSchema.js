import { z } from "zod";

// ==================================
// PHONE NUMBER VALIDATION (US Format)
// ==================================
// Accepts: (555) 555-5555, 555-555-5555, 555.555.5555, 5555555555
// Must be exactly 10 digits
const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4}$/;
const phoneSchema = z.string()
  .min(1, "Phone number is required")
  .refine((val) => {
    const digitsOnly = val.replace(/\D/g, '');
    return digitsOnly.length === 10;
  }, "Phone number must be exactly 10 digits")
  .refine((val) => phoneRegex.test(val), "Invalid phone number format");

const optionalPhoneSchema = z.string()
  .refine((val) => {
    if (!val || val === "") return true;
    const digitsOnly = val.replace(/\D/g, '');
    return digitsOnly.length === 10;
  }, "Phone number must be exactly 10 digits")
  .refine((val) => {
    if (!val || val === "") return true;
    return phoneRegex.test(val);
  }, "Invalid phone number format")
  .optional()
  .or(z.literal(""));

// ==================================
// NAME VALIDATION
// ==================================
// Min 2 chars, Max 50 chars
// Allows: letters, spaces, hyphens, apostrophes, periods
// Examples: John, Mary-Jane, O'Brien, Dr. Smith
const nameRegex = /^[a-zA-Z\s\-'.]+$/;
const nameSchema = z.string()
  .min(1, "This field is required")
  .min(2, "Must be at least 2 characters")
  .max(50, "Must be less than 50 characters")
  .regex(nameRegex, "Only letters, spaces, hyphens, apostrophes and periods allowed")
  .refine((val) => val.trim().length >= 2, "Name cannot be just spaces");

const optionalNameSchema = z.string()
  .refine((val) => {
    if (!val || val === "") return true;
    return val.trim().length >= 2;
  }, "Must be at least 2 characters")
  .refine((val) => {
    if (!val || val === "") return true;
    return val.length <= 50;
  }, "Must be less than 50 characters")
  .refine((val) => {
    if (!val || val === "") return true;
    return nameRegex.test(val);
  }, "Only letters, spaces, hyphens, apostrophes and periods allowed")
  .optional()
  .or(z.literal(""));

// ==================================
// EMAIL VALIDATION
// ==================================
// Standard email format validation
// Max 100 characters
// Prevents: spaces, multiple @, missing domain
const emailSchema = z.string()
  .min(1, "Email is required")
  .email("Invalid email format")
  .max(100, "Email address is too long")
  .refine((val) => !val.includes(" "), "Email cannot contain spaces")
  .refine((val) => {
    return /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val);
  }, "Please enter a valid email address")
  .refine((val) => {
    const parts = val.split("@");
    return parts.length === 2 && parts[0].length > 0 && parts[1].length > 0;
  }, "Invalid email format");

const optionalEmailSchema = z.string()
  .refine((val) => {
    if (!val || val === "") return true;
    return z.string().email().safeParse(val).success;
  }, "Invalid email format")
  .refine((val) => {
    if (!val || val === "") return true;
    return val.length <= 100;
  }, "Email address is too long")
  .refine((val) => {
    if (!val || val === "") return true;
    return !val.includes(" ");
  }, "Email cannot contain spaces")
  .refine((val) => {
    if (!val || val === "") return true;
    return /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val);
  }, "Please enter a valid email address")
  .optional()
  .or(z.literal(""));

// ==================================
// ZIP CODE VALIDATION (US Format)
// ==================================
// 5 digits: 12345
// OR 5+4 format: 12345-6789
const zipRegex = /^\d{5}(-\d{4})?$/;
const zipSchema = z.string()
  .min(1, "ZIP code is required")
  .regex(zipRegex, "ZIP code must be 5 digits or 5+4 format (e.g., 12345 or 12345-6789)")
  .refine((val) => {
    const digits = val.replace(/\D/g, '');
    return digits.length === 5 || digits.length === 9;
  }, "Invalid ZIP code length");

// ==================================
// ADDRESS VALIDATION
// ==================================
// Street Address: Min 5 chars, Max 200 chars
const streetSchema = z.string()
  .min(1, "Street address is required")
  .min(5, "Street address must be at least 5 characters")
  .max(200, "Street address is too long")
  .refine((val) => val.trim().length >= 5, "Street address cannot be just spaces")
  .refine((val) => /[a-zA-Z]/.test(val), "Street address must contain letters")
  .refine((val) => /[0-9]/.test(val), "Street address must contain a number");

// City: Min 2 chars, Max 100 chars, letters/spaces/hyphens/periods
const cityRegex = /^[a-zA-Z\s\-'.]+$/;
const citySchema = z.string()
  .min(1, "City is required")
  .min(2, "City must be at least 2 characters")
  .max(100, "City name is too long")
  .regex(cityRegex, "City name contains invalid characters")
  .refine((val) => val.trim().length >= 2, "City cannot be just spaces");

// State: Must be exactly 2 uppercase letters (AL, CA, NY, etc.)
const stateSchema = z.string()
  .min(1, "State is required")
  .length(2, "State must be 2 characters")
  .regex(/^[A-Z]{2}$/, "State must be 2 uppercase letters");

// ==================================
// ORGANIZATION/COMPANY NAME VALIDATION
// ==================================
// Min 2 chars, Max 200 chars
// Allows: letters, numbers, spaces, common business punctuation
const organizationSchema = z.string()
  .min(1, "Organization name is required")
  .min(2, "Organization name must be at least 2 characters")
  .max(200, "Organization name is too long")
  .refine((val) => val.trim().length >= 2, "Organization name cannot be just spaces")
  .refine((val) => /[a-zA-Z]/.test(val), "Organization name must contain letters");

// ==================================
// TITLE/POSITION VALIDATION
// ==================================
// Min 2 chars, Max 100 chars
// Common job titles like: CEO, VP of Sales, Chief Technology Officer
const titleSchema = z.string()
  .min(1, "Title is required")
  .min(2, "Title must be at least 2 characters")
  .max(100, "Title is too long")
  .refine((val) => val.trim().length >= 2, "Title cannot be just spaces");

// ==================================
// DATE VALIDATION
// ==================================
// ISO Format: YYYY-MM-DD
// Validates actual date exists (not Feb 30, etc.)
const dateSchema = z.string()
  .refine((val) => {
    if (!val || val === "") return true;
    return /^\d{4}-\d{2}-\d{2}$/.test(val);
  }, "Invalid date format (use YYYY-MM-DD)")
  .refine((val) => {
    if (!val || val === "") return true;
    const date = new Date(val);
    return !isNaN(date.getTime()) && date.toISOString().split('T')[0] === val;
  }, "Invalid date - please check the date is correct")
  .optional()
  .or(z.literal(""));

// ==================================
// FACILITY NAME VALIDATION
// ==================================
// Similar to organization but for healthcare facilities
const facilityNameSchema = z.string()
  .min(1, "Facility name is required")
  .min(2, "Facility name must be at least 2 characters")
  .max(200, "Facility name is too long")
  .refine((val) => val.trim().length >= 2, "Facility name cannot be just spaces");

// ============================================================================
// STEP 1: Healthcare Organization & Primary Contact
// ============================================================================
export const step1Schema = z.object({
  // Organization Info
  legalEntityName: organizationSchema,
  dbaName: z.string()
    .min(1, "DBA name is required")
    .min(2, "DBA name must be at least 2 characters")
    .max(200, "DBA name is too long")
    .refine((val) => val.trim().length >= 2, "DBA name cannot be just spaces")
    .refine((val) => /[a-zA-Z]/.test(val), "DBA name must contain letters"),
  sameAsLegal: z.boolean().optional(),
  
  // Primary Contact
  firstName: nameSchema,
  lastName: nameSchema,
  title: titleSchema,
  workPhone: phoneSchema,
  cellPhone: optionalPhoneSchema,
  email: emailSchema,
  emailVerified: z.boolean().optional(),
});

// ============================================================================
// STEP 2: Facility Details
// ============================================================================
export const step2Schema = z.object({
  facilityType: z.string()
    .min(1, "Facility type is required"),
});

// ============================================================================
// STEP 3: Leadership Contacts
// ============================================================================
export const step3Schema = z.object({
  // CEO - ALL OPTIONAL (no required prop in JSX)
  sameAsPrimaryCEO: z.boolean().optional(),
  ceoFirstName: optionalNameSchema,
  ceoLastName: optionalNameSchema,
  ceoPhone: optionalPhoneSchema,
  ceoEmail: optionalEmailSchema,
  
  // Director of Quality - ALL OPTIONAL (no required prop in JSX)
  sameAsPrimaryDOQ: z.boolean().optional(),
  doqFirstName: optionalNameSchema,
  doqLastName: optionalNameSchema,
  doqPhone: optionalPhoneSchema,
  doqEmail: optionalEmailSchema,
  
  // Invoicing Contact - ALL REQUIRED (has required prop in JSX)
  sameAsPrimaryInvoice: z.boolean().optional(),
  invoiceFirstName: nameSchema,
  invoiceLastName: nameSchema,
  invoiceTitle: z.string().optional(),
  invoicePhone: phoneSchema,
  invoiceEmail: emailSchema,
  
  // Billing Address - ALL REQUIRED (all have required prop in JSX)
  billingStreet: streetSchema,
  billingCity: citySchema,
  billingState: stateSchema,
  billingZip: zipSchema,
});

// ============================================================================
// STEP 4: Site Information
// ============================================================================
export const step4Schema = z.object({
  locationChoice: z.string().nullable().optional(),
  
  // Fields for single location
  facilityName: z.string().optional(),
  singleLocationStreet: z.string().optional(),
  singleLocationCity: z.string().optional(),
  singleLocationState: z.string().optional(),
  singleLocationZip: z.string().optional(),
  
  // Fields for multiple locations
  uploadedFiles: z.array(z.any()).optional(),
});

// ============================================================================
// STEP 5: Services & Certifications
// ============================================================================
export const step5Schema = z.object({
  selectedServices: z.array(z.string())
    .min(1, "Please select at least one service"),
  
  selectedStandards: z.array(z.string()).optional(),
  
  // Date fields with comprehensive validation
  expirationDate: dateSchema,
  applicationDate: dateSchema,
  
  thrombolyticDates: z.array(z.string()).optional(),
  thrombectomyDates: z.array(z.string()).optional(),
});

// ============================================================================
// STEP 6: Review & Submit
// ============================================================================
export const step6Schema = z.object({
  certifyChecked: z.boolean()
    .refine((val) => val === true, {
      message: "You must certify the information is accurate",
    }),
});

// ============================================================================
// COMPLETE FORM SCHEMA (All Steps Combined)
// ============================================================================
export const completeFormSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)
  .merge(step6Schema);