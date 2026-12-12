# Patient Details Modal

## Source
- [app/nursing-portal/patients/page.tsx](../../app/nursing-portal/patients/page.tsx)

## Purpose
Displays a read-only patient summary for a selected patient record from the nursing assignment table.

## Trigger
- User clicks the View button on a patient row.
- The selected patient is stored in local state and the overlay opens.

## Behavior
- Fullscreen dimmed backdrop with centered white card.
- Header includes demo patient summary label, patient name, and UHID.
- Close button in the top-right dismisses the modal.
- A 2-column summary grid shows key patient metadata:
  - Age / Gender
  - Ward / Bed
  - Attending Doctor
  - Admission Date
  - Care Status
  - Priority
- A care summary panel shows the patient diagnosis.
- Primary action is a Close button.

## Design notes
- Dark overlay and white modal card align with the hospital dashboard theme.
- Uses semantic dialog role and aria-modal for accessibility.
- Content is informational only and not intended for real clinical decisions.

## Demo status
This modal is frontend-only and no patient data is persisted or synced to a backend.
