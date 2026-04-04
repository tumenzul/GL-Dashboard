import PhaseRow from './PhaseRow';

export default function PhaseTimeline({ phases, isAdmin, onEditPhase, onDeletePhase }) {
  if (!phases || phases.length === 0) {
    return <p className="text-sm text-gray-400 py-4 text-center">Phase бүртгэгдээгүй байна</p>;
  }

  return (
    <div className="divide-y divide-gray-100">
      {phases.map(phase => (
        <PhaseRow
          key={phase.id}
          phase={phase}
          isAdmin={isAdmin}
          onEdit={onEditPhase}
          onDelete={onDeletePhase}
        />
      ))}
    </div>
  );
}
