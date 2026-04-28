/** Preview entry for WeeklyReviewScreen. AMA-1596. */
import { createRoot } from 'react-dom/client';
import './styles/redesign-tokens.css';
import { PhonePreview } from './components/redesign/preview-helpers';
import { WeeklyReviewScreen } from './components/redesign/screens/agent';

const root = document.getElementById('root');
if (root) createRoot(root).render(<PhonePreview Screen={WeeklyReviewScreen} />);
