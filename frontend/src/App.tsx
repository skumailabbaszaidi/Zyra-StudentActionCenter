import { useState } from 'react';
import StudentDirectory from './pages/StudentDirectory';
import ActionCenter from './pages/ActionCenter';

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (selectedId) {
    return <ActionCenter studentId={selectedId} onBack={() => setSelectedId(null)} />;
  }

  return <StudentDirectory onSelect={setSelectedId} />;
}
