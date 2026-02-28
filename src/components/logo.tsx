import { Leaf } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-primary p-2 rounded-lg">
        <Leaf className="h-6 w-6 text-primary-foreground" />
      </div>
      <div className='flex flex-col'>
        <span className="text-sm font-medium text-muted-foreground -mb-1">CleanMadurai</span>
        <span className="text-xl font-bold text-foreground">
          Ops Hub
        </span>
      </div>
    </div>
  );
}
