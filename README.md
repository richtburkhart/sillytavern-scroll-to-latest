# Scroll to Latest for SillyTavern

A 44 px button for the reading view. Appears when the reader scrolls away from the end; jumps to the current end, then hides. Hidden in Visual Novel view. No network, prompts, storage, external assets, or model calls.

## SillyTavern 1.19

Use Extensions → Install extension. Enter the repository HTTPS URL, use the exact release tag in the branch field, and install for the current user. Refresh if prompted. Check that the button is absent at the bottom and in Visual Novel mode. A long response should remain readable and the button must not cover the composer.

For updates, validate the new immutable tag in staging, then use the Extensions manager to remove the old version and install the new exact tag. Reload between removal and installation if requested. To roll back, disable or uninstall immediately, then reinstall the previous exact tag if needed. Verify both views after rollback. Never restore a whole instance to roll back this extension: that could erase newer story turns.

Only generic extension source belongs in this repository. Never include story exports, account configuration, API keys, or character art.
