'use client';

import type { Task } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AlarmClock,
  MapPin,
  Navigation,
  CheckCircle,
  AlertTriangle,
  Trash2,
  Camera,
  Loader2,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import * as React from 'react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

interface TaskCardProps {
  task: Task;
}

const priorityVariant: { [key: string]: 'destructive' | 'secondary' | 'default' } = {
  High: 'destructive',
  Medium: 'secondary',
  Low: 'default',
};

const statusColor: { [key: string]: string } = {
  Pending: 'text-yellow-600',
  Accepted: 'text-blue-600',
  'In Progress': 'text-purple-600',
  Completed: 'text-green-600',
};

export function TaskCard({ task }: TaskCardProps) {
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [newStatus, setNewStatus] = React.useState<Task['status'] | null>(null);
  const [isUpdating, setIsUpdating] = React.useState(false);

  const handleStatusUpdate = (status: Task['status']) => {
    setNewStatus(status);
    setIsDialogOpen(true);
  };
  
  const handleConfirmUpdate = () => {
    setIsUpdating(true);
    setTimeout(() => {
        setIsUpdating(false);
        setIsDialogOpen(false);
        toast({
            title: `Task #${task.id} Updated`,
            description: `Status changed to "${newStatus}"`,
        });
    }, 1500)
  }

  const timeLeft = task.deadline.getTime() - new Date().getTime();
  const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60));
  const minutesLeft = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-bold leading-tight">
              {task.title}
            </CardTitle>
            {task.type === 'complaint' ? (
              <AlertTriangle className="h-5 w-5 text-destructive" />
            ) : (
              <Trash2 className="h-5 w-5 text-primary" />
            )}
          </div>
          <CardDescription className="flex items-center gap-2 pt-1">
            <MapPin className="h-4 w-4" />
            <span>{task.location}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className={`font-semibold ${statusColor[task.status]}`}>{task.status}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Priority:</span>
              <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Time Left:</span>
              <div className="flex items-center gap-1 font-semibold text-muted-foreground">
                <AlarmClock className="h-4 w-4" />
                <span>
                  {hoursLeft > 0 ? `${hoursLeft}h ${minutesLeft}m` : `${minutesLeft}m`}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 items-stretch">
          <Link
            href={`https://www.google.com/maps/search/?api=1&query=${task.coords.lat},${task.coords.lng}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full">
              <Navigation className="mr-2 h-4 w-4" />
              Navigate
            </Button>
          </Link>

          <DropdownStatusButton onStatusSelect={handleStatusUpdate} currentStatus={task.status} />
        </CardFooter>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Task Status</DialogTitle>
            <DialogDescription>
              You are updating task #{task.id} to "{newStatus}".
            </DialogDescription>
          </DialogHeader>
          {newStatus === 'Completed' ? (
            <div className="grid gap-4 py-4">
              <p className='text-sm text-muted-foreground'>Photo evidence is required for task completion.</p>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="before-picture">
                  <Camera className="mr-2 h-4 w-4 inline-block" />
                  Before Photo
                </Label>
                <Input id="before-picture" type="file" accept="image/*" capture="environment" />
              </div>
              <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="after-picture">
                  <CheckCircle className="mr-2 h-4 w-4 inline-block" />
                  After Photo
                </Label>
                <Input id="after-picture" type="file" accept="image/*" capture="environment" />
              </div>
            </div>
          ) : (
            <div className="py-4">
              <p>Please confirm this status update.</p>
            </div>
          )}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" disabled={isUpdating}>Cancel</Button>
            </DialogClose>
            <Button onClick={handleConfirmUpdate} disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Confirm Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}


import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
  
  interface DropdownStatusButtonProps {
    onStatusSelect: (status: Task['status']) => void;
    currentStatus: Task['status'];
  }
  
  function DropdownStatusButton({ onStatusSelect, currentStatus }: DropdownStatusButtonProps) {
    const availableStatuses: Task['status'][] = ['Accepted', 'In Progress', 'Completed', 'Rejected'];
    const disabled = currentStatus === 'Completed' || currentStatus === 'Rejected';

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="w-full" disabled={disabled}>Update Status</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          {availableStatuses.map((status) => (
            <DropdownMenuItem key={status} onSelect={() => onStatusSelect(status)}>
              {status}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
