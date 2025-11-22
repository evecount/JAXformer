# Marketplace Wiring Guide & To-Do

This document outlines the necessary steps to transition the Template Marketplace from a static, mocked-up page to a fully functional, dynamic platform backed by Firebase Firestore.

## Objective

The goal is to allow authenticated users to submit their own JAX/FLAX code templates for others to view and eventually purchase. This involves creating a submission workflow, storing templates in Firestore, and displaying them in real-time.

---

## 1. Frontend: Template Submission Form

-   **Location:** Create a new page or a dialog/modal accessible from the `/marketplace` page.
-   **Fields:** The form should capture all necessary data for a `Template` object:
    -   `name` (Text Input)
    -   `description` (Textarea)
    -   `jaxCode` (Textarea, preferably with a monospace font)
    -   `price` (Number Input)
    -   `timeSaved` (Text Input, e.g., "20+ hours")
-   **Validation:** Implement client-side validation to ensure all required fields are filled correctly.
-   **Authentication Check:** The form should only be accessible or submittable by authenticated users.

## 2. Backend: Firestore Integration

-   **Service Function (`src/services/template-service.ts`):**
    -   Create a `saveTemplate` function that takes the form data as input.
    -   This function will call `addDoc` to save the new template to the `/templates` collection in Firestore.
    -   It must automatically inject the authenticated user's UID as the `creatorId`.
    -   It should include a `createdAt` server timestamp.
-   **Security Rules (`firestore.rules`):**
    -   Verify that the rule for `match /templates/{templateId}` allows `create` operations.
    -   The rule must ensure `request.auth != null` (user is signed in).
    -   The rule must validate that the `creatorId` in the new document (`request.resource.data.creatorId`) matches the UID of the user making the request (`request.auth.uid`). This prevents users from creating templates on behalf of others.

## 3. Frontend: Displaying Live Data

-   **Modify `/app/marketplace/page.tsx`:**
    -   Remove the mocked data array.
    -   Use the `useCollection` hook from `@/firebase` to listen to the `/templates` collection in real-time.
    -   The hook should handle loading states (e.g., show skeletons) and empty states (e.g., show a "Be the first to contribute!" message).
    -   Map over the data returned from the hook to render the `TemplateCard` components dynamically.

This guide will help us stay on track as we build out this exciting feature.
