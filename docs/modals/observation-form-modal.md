# Observation Form Modal

## Source
- [app/nursing-portal/vitals/page.tsx](../../app/nursing-portal/vitals/page.tsx)

## Purpose
Provides a form for entering demo patient observations and previewing the UI workflow without persisting real clinical data.

## Trigger
- User clicks the action to open the observations form from the nursing vitals screen.

## Behavior
- Full-screen dimmed background and centered form card.
- Header includes a title and explanatory subtitle.
- Form fields include:
  - Patient selector
  - Temperature
  - Systolic blood pressure
  - Diastolic blood pressure
  - Pulse rate
  - Respiratory rate
  - Oxygen saturation
  - Optional notes
- Form validation is demo-only and intended to showcase UI behavior.
- Actions:
  - Cancel closes the modal
  - Submit saves the form in the prototype workflow and closes the modal

## Design notes
- Large form layout fits more clinical fields than the smaller review modal.
- Uses a single-column mobile stack and responsive 2-column layout on larger screens.
- Alert styling is intentionally clear when the demo form is used for illustration only.

## Demo status
This form is not connected to a live EHR, monitoring system, or clinical backend.
