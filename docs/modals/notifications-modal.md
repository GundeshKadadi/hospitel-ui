# Notifications Modal

## Source
- [components/layout/header.tsx](../../components/layout/header.tsx)

## Purpose
Displays the app-level notifications popover for hospital updates and quick access to an alerts center.

## Trigger
- User clicks the notifications bell icon in the global header.

## Behavior
- Positioned as a floating panel anchored to the header action button.
- Header includes a title and number-of-updates badge.
- Body lists notification items with an icon, message, and timestamp.
- Footer link opens the Alerts Center.
- A small footer hint clarifies that notifications are demo data only.

## Design notes
- This is a lightweight popover rather than a full-screen modal.
- It uses the same hospital accent colors and card styling patterns as the rest of the shell.
- It is not part of a clinical workflow and should not be treated as live operational alerting.

## Demo status
The notifications content is sample UI data and is not linked to a real alerting or event system.
