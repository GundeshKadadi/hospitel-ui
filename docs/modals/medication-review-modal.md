# Medication Review Modal

## Source
- [app/nursing-portal/medications/page.tsx](../../app/nursing-portal/medications/page.tsx)

## Purpose
Allows a nurse to review a selected medication task and mark a demo administration status before closing the task.

## Trigger
- User clicks a medication task card or action trigger from the nursing medication list.
- The selected task is stored in local state and the dialog opens.

## Behavior
- Full-screen backdrop with centered modal.
- Header: Demo workflow, task title, and patient bed information.
- Medication summary panel shows:
  - Medication name
  - Dose and route
  - Scheduled time
- Safety notice warns that this prototype cannot verify prescription validity, allergies, dosage safety, or clinical suitability.
- Form includes:
  - Demo status select: Administered, Held, or Not Administered
  - Notes textarea, required when the action is not Administered
- Actions:
  - Cancel closes the dialog without saving
  - Save demo status submits the selected action and closes the modal

## Design notes
- Strong warning styling is used to reinforce that the UI is a prototype only.
- The modal follows the same hospital dark overlay and white panel pattern as other demo dialogs.

## Demo status
This modal is not connected to medication records, ward systems, or pharmacy APIs.
