import type { SmartBin } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  MapPin,
  Clock,
  HeartPulse,
  Trash2,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

interface BinCardProps {
  bin: SmartBin;
}

const getFillColor = (percentage: number) => {
  if (percentage > 80) return 'bg-destructive';
  if (percentage > 60) return 'bg-yellow-500';
  return 'bg-primary';
};

const statusIcon: { [key: string]: React.ReactNode } = {
    Healthy: <HeartPulse className="h-4 w-4 text-green-500" />,
    'Needs Maintenance': <HeartPulse className="h-4 w-4 text-yellow-500" />,
    Offline: <HeartPulse className="h-4 w-4 text-red-500" />,
}

export function BinCard({ bin }: BinCardProps) {
  const fillColorClass = getFillColor(bin.fillPercentage);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-bold leading-tight">{bin.id}</CardTitle>
            <Trash2 className="h-5 w-5 text-primary" />
        </div>
        <CardDescription className="flex items-center gap-2 pt-1">
          <MapPin className="h-4 w-4" />
          <span>{bin.location}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div>
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-sm font-medium">Fill Level</span>
            <span className={`text-xl font-bold ${fillColorClass.replace('bg-', 'text-')}`}>
              {bin.fillPercentage}%
            </span>
          </div>
          <Progress value={bin.fillPercentage} indicatorClassName={fillColorClass} />
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground flex items-center gap-1.5"><Clock className="h-4 w-4" />Last collected:</span>
            <span className="font-semibold">{formatDistanceToNow(bin.lastCollected, { addSuffix: true })}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground flex items-center gap-1.5"><HeartPulse className="h-4 w-4" />Health Status:</span>
            <span className={`font-semibold flex items-center gap-1.5`}>
                {statusIcon[bin.status]} {bin.status}
            </span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link
            href={`https://www.google.com/maps/search/?api=1&query=${bin.coords.lat},${bin.coords.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button variant="outline" className="w-full">
                View on Map
            </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
