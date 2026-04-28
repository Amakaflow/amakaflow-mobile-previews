/** Preview entry for TelegramSetupScreen (live state). AMA-1617. */
import { createRoot } from 'react-dom/client';
import './styles/redesign-tokens.css';
import { PhonePreview } from './components/redesign/preview-helpers';
import { TelegramSetupScreen } from './components/redesign/screens/agent';

const root = document.getElementById('root');
if (root) createRoot(root).render(<PhonePreview Screen={TelegramSetupScreen} />);
