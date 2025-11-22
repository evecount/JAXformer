# Marketplace & Private Armory: Wiring Guide

This document outlines the necessary steps to transition the Template Marketplace from a static page to a fully functional, dynamic platform backed by Firebase Firestore. It also clarifies the dual purpose of the platform: enabling both a public marketplace and a user's private "armory" of tools.

## Objective

The goal is to allow authenticated users to create and save JAX/FLAX code templates. These templates can either be submitted to the public community marketplace or kept as private, purpose-built tools for their own agents—like a spy getting custom gear from a specialized outfitter.

---

## 1. Frontend: The Forge (Submission Form)

-   **Location:** A new page or a dialog/modal accessible from the `/marketplace` page, acting as the "forge."
-   **Fields:** The form should capture all necessary data for a `Template` object:
    -   `name` (Text Input)
    -   `description` (Textarea)
    -   `jaxCode` (Textarea, preferably with a monospace font)
    -   `price` (Number Input)
    -   `timeSaved` (Text Input, e.g., "20+ hours")
    -   `isPublic` (Checkbox/Switch - "List on public marketplace?")
-   **Validation:** Implement client-side validation to ensure all required fields are filled correctly.
-   **Authentication Check:** The form must only be accessible or submittable by authenticated users.

## 2. Backend: Firestore Integration

-   **Service Function (`src/services/template-service.ts`):**
    -   Create a `saveTemplate` function that takes the form data as input.
    -   This function will call `addDoc` to save the new template to the `/templates` collection in Firestore.
    -   It must automatically inject the authenticated user's UID as the `creatorId`.
    -   It should include a `createdAt` server timestamp and respect the `isPublic` flag.
-   **Security Rules (`firestore.rules`):**
    -   The rules for `match /templates/{templateId}` must be robust.
    -   `create`: Must ensure `request.auth != null` and `request.resource.data.creatorId == request.auth.uid`.
    -   `read`: If `resource.data.isPublic == true`, anyone can read. If `isPublic == false`, only the `creatorId` can read.
    -   `update`: Only the `creatorId` can update their own templates.

## 3. Frontend: Displaying Data (Marketplace & Armory)

-   **Modify `/app/marketplace/page.tsx`:**
    -   This page will now primarily display *public* templates (`where("isPublic", "==", true)`).
    -   Use the `useCollection` hook from `@/firebase` to listen to the `/templates` collection with the appropriate query.
    -   Handle loading and empty states.
-   **Create a New User Dashboard/Armory Page:**
    -   A new route (e.g., `/dashboard/my-tools`) will display the user's *private* templates (`where("creatorId", "==", user.uid)`).
    -   This allows users to manage their secret, purpose-built tools without ever exposing them publicly.

This guide clarifies the dual-purpose nature of our platform, empowering users as both community contributors and as creators of their own specialized, private toolsets.
