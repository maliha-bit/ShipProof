import { useState } from 'react';
import Sidebar, { NAV } from './components/Sidebar.jsx';
import Toast from './components/Toast.jsx';
import OwnerPage from './pages/OwnerPage.jsx';
import ShipmentPage from './pages/ShipmentPage.jsx';
import ClerkPage from './pages/ClerkPage.jsx';
import CarbonPage from './pages/CarbonPage.jsx';
import useHashRoute from './hooks/useHashRoute.js';
import { SHIPMENTS } from './utils/data.js';
import { nowTime } from './utils/format.js';

export default function App() {
  const [route, go] = useHashRoute(NAV.map((n) => n.id), 'owner');
  const [shipments, setShipments] = useState(SHIPMENTS);
  const [activeId, setActiveId] = useState('SH-104');
  const [escalations, setEscalations] = useState({}); // id -> log lines
  const [toast, setToast] = useState('');

  const lateCount = shipments.filter((s) => s.steps.some((x) => x.state === 'late')).length;

  const openShipment = (id) => {
    setActiveId(id);
    go('shipment');
  };

  const escalate = (id) => {
    const s = shipments.find((x) => x.id === id);
    const step = s.steps.find((x) => x.state === 'late' || x.state === 'risk');
    const level = (escalations[id]?.length || 0) === 0 ? 'commercial manager' : 'factory owner';
    const line = `${nowTime()} · SMS to ${level} about ${step?.type ?? 'shipment'} step`;
    setEscalations((e) => ({ ...e, [id]: [...(e[id] || []), line] }));
    setToast(`${id}: SMS sent to ${level}`);
  };

  // Clerk marks a step done from the no-login link; risk clears when nothing is late.
  const completeStep = (id, type, proof) => {
    setShipments((list) =>
      list.map((s) => {
        if (s.id !== id) return s;
        const steps = s.steps.map((x) => (x.type === type ? { ...x, state: 'done', due: `Done ${nowTime()}`, proof } : x));
        const stillLate = steps.some((x) => x.state === 'late' || x.state === 'risk');
        return { ...s, steps, risk: stillLate ? s.risk : 0 };
      })
    );
    setToast(`${id}: ${type} marked done with photo proof`);
  };

  const pages = {
    owner: <OwnerPage shipments={shipments} escalations={escalations} onOpen={openShipment} onEscalate={escalate} />,
    shipment: (
      <ShipmentPage
        shipments={shipments}
        activeId={activeId}
        onSelect={setActiveId}
        escalations={escalations[activeId] || []}
        onEscalate={escalate}
        notify={setToast}
      />
    ),
    clerk: <ClerkPage shipment={shipments.find((s) => s.id === 'SH-104')} onComplete={completeStep} go={go} />,
    carbon: <CarbonPage notify={setToast} />,
  };

  return (
    <div className="app">
      <Sidebar route={route} go={go} lateCount={lateCount} />
      <main className="main" key={route}>
        <p className="sample-note">Prototype · sample data, invented names and amounts</p>
        {pages[route]}
      </main>
      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
