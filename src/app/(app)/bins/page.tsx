import { BinCard } from '@/components/bins/bin-card';
import { smartBins } from '@/lib/data';

export default function BinsPage() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {smartBins.map((bin) => (
          <BinCard key={bin.id} bin={bin} />
        ))}
      </div>
    </div>
  );
}
