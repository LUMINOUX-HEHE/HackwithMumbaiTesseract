import { CompetitorData } from '@/types/chat.types';

export function CompetitorComparisonTable({ data }: { data: CompetitorData[] }) {
  return (
    <div className="my-4 overflow-hidden border border-border rounded-2xl">
      <table className="w-full text-left text-xs">
        <thead className="bg-muted text-text-secondary font-bold uppercase tracking-wider">
          <tr>
            <th className="px-4 py-3">Competitor</th>
            <th className="px-4 py-3">Core Offering</th>
            <th className="px-4 py-3">Strategy</th>
            <th className="px-4 py-3">Pricing</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.map((comp, i) => (
            <tr key={i} className="hover:bg-white/5 transition-colors">
              <td className="px-4 py-3 font-bold text-white">{comp.name}</td>
              <td className="px-4 py-3 text-text-secondary">{comp.offering}</td>
              <td className="px-4 py-3 text-text-secondary">{comp.strategy}</td>
              <td className="px-4 py-3 text-primary font-medium">{comp.pricing}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
