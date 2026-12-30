// Words nearly every app needs and One UI itself does not say. They are in One
// UI's catalogs, so they are translated once and the same everywhere; an app
// uses them with t() like its own. Nothing imports this file: it is read by
// the checker (bin/i18n.mjs).
import { tk } from './tk.js';

export const COMMON = [
  tk('Save'), tk('Saved'), tk('Saving'), tk('Not saved yet'), tk('Undo'), tk('Apply'), tk('Dismiss'), tk('Try again'), tk('Continue'),
  tk('Yes'), tk('No'), tk('state|On'), tk('state|Off'), tk('Install'), tk('Uninstall'), tk('Update'), tk('Restart'), tk('Settings'),
  tk('Overview'), tk('System'), tk('Info'), tk('Details'), tk('State'), tk('Version'), tk('File'), tk('Files'), tk('Folder'), tk('Folders'),
  tk('Path'), tk('Log'), tk('Password'), tk('User'), tk('Administrator'), tk('Network'), tk('Storage'), tk('Memory'), tk('Port'), tk('Address'),
  tk('Recommended'), tk('none'), tk('not known'), tk('Unknown'), tk('Failed'), tk('Finished'), tk('Waiting'), tk('Working'), tk('Starting'), tk('Stopping'),
  tk('Shared folders'), tk('Nothing in here.'), tk('Credits'), tk('Provided by'), tk('Theme and design'), tk('Choose a folder'),
  tk('The events could not be read.'), tk('The page could not be read.'), tk('{package} has been updated. Reload to use the new version.'),
];
