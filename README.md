# DNV Healthcare Multi-Step Form

A 6-step healthcareform built with ReactJs, featuring form validation, file uploads, and a review/submit workflow and progress bar.

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm 

### Install Dependencies
```bash
npm i
```

### Run Development Server
```bash
npm run dev
```

## Tech Stack

- **React** (v18) - UI framework
- **React Hook Form** - Form state management and validation
- **Zod** - Schema validation for form inputs
- **CSS3** - Custom styling with responsive design
- **Vite** - Build tool and development server

## Development Approach

### Architecture
The form is structured as a multi-step wizard with 6 distinct steps:
1. Healthcare Organization & Primary Contact
2. Facility Details
3. Leadership Contacts
4. Site Information
5. Services & Certifications
6. Review & Submit

### Key Design Decisions

**State Management**: React Hook Form manages all form state centrally, eliminating prop drilling and ensuring data persists across step navigation.

**Validation Strategy**: Zod schemas validate each step independently before allowing progression, with comprehensive industry-standard validation rules (phone numbers, emails, ZIP codes, addresses).

**Component Structure**: Each step is an isolated component that receives `register`, `errors`, `watch`, and `setValue` props from the parent form, promoting reusability and maintainability.

**Styling Approach**: Custom CSS with a mobile-first responsive design, following the Figma design specifications with precise spacing, colors, and typography.

**User Experience**: 
- Progress indicator shows completion status
- Collapsible review sections with edit functionality
- Auto-scroll to validation errors
- Conditional field rendering based on user selections

## Assumptions Made

1. **Single Session**: Form data is maintained only during the active session. No backend persistence was implemented as this is a frontend-only challenge.

2. **File Upload**: CSV/Excel uploads for multiple locations are simulated client-side. 

3. **Email Verification**: The "Send Verification Email" button is non-functional as it requires backend email service integration.

4. **Location Data**: For "Single Location" selection, users only need to select the option without providing detailed address information (as per design requirements).

5. **Services & Standards**: Pre-defined service lists and certification standards are hardcoded. 


## Known Issues & Limitations

1. **Browser Storage**: Form data is not persisted in localStorage/sessionStorage, so refreshing the page will lose all entered data.

2. **File Processing**: Uploaded CSV/Excel files are only stored as metadata (filename, size). 

3. **Date Pickers**: Native HTML5 date inputs are used. 

4. **Accessibility**: While basic ARIA labels and keyboard navigation are implemented, a full accessibility audit and screen reader testing would be beneficial.

5. **PDF/CSV Export**: Download buttons in the review page are placeholders. Actual document generation would require libraries like jsPDF or CSV generation utilities.

## Development Tools Used

- **ChatGPT** - AI assistant for code debugging, and problem-solving and css styling
- **Figma** - Design reference for UI implementation
- **Chrome DevTools** - Browser debugging and responsive testing



**Developer**: Kanchana  
**Date**: December 2025