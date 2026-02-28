'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LogIn, LogOut, Clock, Calendar } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function AttendancePage() {
    const [shiftStatus, setShiftStatus] = useState<'off' | 'on'>('off');
    const [checkInTime, setCheckInTime] = useState<Date | null>(null);
    const [elapsedTime, setElapsedTime] = useState('00:00:00');
    const { toast } = useToast();

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (shiftStatus === 'on' && checkInTime) {
            interval = setInterval(() => {
                const now = new Date();
                const diff = now.getTime() - checkInTime.getTime();
                const hours = String(Math.floor(diff / 3600000)).padStart(2, '0');
                const minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
                const seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
                setElapsedTime(`${hours}:${minutes}:${seconds}`);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [shiftStatus, checkInTime]);

    const handleCheckIn = () => {
        const now = new Date();
        setCheckInTime(now);
        setShiftStatus('on');
        toast({
            title: 'Shift Started',
            description: `You checked in at ${now.toLocaleTimeString()}.`,
        });
    };

    const handleCheckOut = () => {
        setShiftStatus('off');
        toast({
            title: 'Shift Ended',
            description: `Total work hours: ${elapsedTime}.`,
        });
    };

    return (
        <div className="max-w-md mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Shift Management</CardTitle>
                    <CardDescription>
                        {shiftStatus === 'off'
                            ? 'Start your shift by checking in.'
                            : 'Your shift is currently active.'}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 text-center">
                    {shiftStatus === 'on' && checkInTime && (
                        <div className="space-y-4">
                             <div className="flex flex-col rounded-lg border p-4">
                                <dt className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-2"><Calendar className="h-4 w-4" /> Shift Started At</dt>
                                <dd className="text-2xl font-bold">{checkInTime.toLocaleTimeString()}</dd>
                            </div>
                            <div className="flex flex-col rounded-lg border bg-primary/10 p-4">
                                <dt className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-2"><Clock className="h-4 w-4 text-primary" /> Current Duration</dt>
                                <dd className="text-4xl font-bold tabular-nums text-primary">{elapsedTime}</dd>
                            </div>
                        </div>
                    )}
                    {shiftStatus === 'off' && (
                        <div className="p-8 border-dashed border-2 rounded-lg">
                            <p className="text-muted-foreground">You are currently off-shift.</p>
                        </div>
                    )}
                </CardContent>
                <CardFooter>
                    {shiftStatus === 'off' ? (
                        <Button className="w-full" size="lg" onClick={handleCheckIn}>
                            <LogIn className="mr-2 h-4 w-4" /> Check In
                        </Button>
                    ) : (
                        <Button variant="destructive" className="w-full" size="lg" onClick={handleCheckOut}>
                            <LogOut className="mr-2 h-4 w-4" /> Check Out
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
