import { useState, useCallback } from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import OverviewCards from './components/dashboard/OverviewCards';
import SystemSection from './components/dashboard/SystemSection';
import StatusUpdatesFeed from './components/dashboard/StatusUpdatesFeed';
import ExchangeRatesPanel from './components/dashboard/ExchangeRatesPanel';
import AdminLogin from './components/admin/AdminLogin';
import PhaseEditor from './components/admin/PhaseEditor';
import SystemEditor from './components/admin/SystemEditor';
import StatusUpdateForm from './components/admin/StatusUpdateForm';
import DataManager from './components/admin/DataManager';
import ConfirmDialog from './components/ui/ConfirmDialog';
import { Settings } from 'lucide-react';

function DashboardApp() {
  const { data, addPhase, updatePhase, deletePhase, updateSystem } = useDashboard();

  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('gl-admin') === 'true');
  const [showLogin, setShowLogin] = useState(false);

  // Phase editor state
  const [phaseEditorOpen, setPhaseEditorOpen] = useState(false);
  const [editingPhase, setEditingPhase] = useState(null);
  const [activeSystemId, setActiveSystemId] = useState(null);

  // System editor state
  const [systemEditorOpen, setSystemEditorOpen] = useState(false);
  const [editingSystem, setEditingSystem] = useState(null);

  // Delete confirmation state
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, systemId: null, phaseId: null });

  const handleLogout = () => {
    sessionStorage.removeItem('gl-admin');
    setIsAdmin(false);
  };

  const handleAddPhase = useCallback((systemId) => {
    setActiveSystemId(systemId);
    setEditingPhase(null);
    setPhaseEditorOpen(true);
  }, []);

  const handleEditPhase = useCallback((systemId, phase) => {
    setActiveSystemId(systemId);
    setEditingPhase(phase);
    setPhaseEditorOpen(true);
  }, []);

  const handleSavePhase = useCallback((phaseData) => {
    if (editingPhase) {
      updatePhase(activeSystemId, editingPhase.id, phaseData);
    } else {
      addPhase(activeSystemId, phaseData);
    }
  }, [editingPhase, activeSystemId, updatePhase, addPhase]);

  const handleDeletePhase = useCallback((systemId, phaseId) => {
    setDeleteConfirm({ open: true, systemId, phaseId });
  }, []);

  const confirmDelete = useCallback(() => {
    deletePhase(deleteConfirm.systemId, deleteConfirm.phaseId);
  }, [deleteConfirm, deletePhase]);

  const handleEditSystem = useCallback((system) => {
    setEditingSystem(system);
    setSystemEditorOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        isAdmin={isAdmin}
        onAdminToggle={() => setShowLogin(true)}
        onLogout={handleLogout}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
        {/* Overview Cards */}
        <OverviewCards />

        {/* Admin tools */}
        {isAdmin && (
          <div className="space-y-4">
            <StatusUpdateForm />
            <DataManager />
          </div>
        )}

        {/* System Sections */}
        {data.systems.map(system => (
          <div key={system.id}>
            {isAdmin && (
              <div className="flex justify-end mb-2">
                <button
                  onClick={() => handleEditSystem(system)}
                  className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors"
                >
                  <Settings size={12} />
                  Систем засах
                </button>
              </div>
            )}
            <SystemSection
              system={system}
              isAdmin={isAdmin}
              onEditPhase={(phase) => handleEditPhase(system.id, phase)}
              onDeletePhase={(phaseId) => handleDeletePhase(system.id, phaseId)}
              onAddPhase={handleAddPhase}
            />
          </div>
        ))}

        {/* Exchange Rates */}
        <ExchangeRatesPanel />

        {/* Status Updates */}
        <StatusUpdatesFeed isAdmin={isAdmin} />
      </main>

      <Footer />

      {/* Modals */}
      <AdminLogin
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={() => setIsAdmin(true)}
      />

      <PhaseEditor
        isOpen={phaseEditorOpen}
        onClose={() => setPhaseEditorOpen(false)}
        onSave={handleSavePhase}
        phase={editingPhase}
        phases={activeSystemId ? (data.systems.find(s => s.id === activeSystemId)?.phases || []) : []}
      />

      {editingSystem && (
        <SystemEditor
          isOpen={systemEditorOpen}
          onClose={() => { setSystemEditorOpen(false); setEditingSystem(null); }}
          system={editingSystem}
        />
      )}

      <ConfirmDialog
        isOpen={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, systemId: null, phaseId: null })}
        onConfirm={confirmDelete}
        title="Phase устгах"
        message="Энэ phase-ийг устгахдаа итгэлтэй байна уу?"
      />
    </div>
  );
}

export default function App() {
  return (
    <DashboardProvider>
      <DashboardApp />
    </DashboardProvider>
  );
}
