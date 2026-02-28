import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Map, List } from 'lucide-react';
import { TaskCard } from '@/components/dashboard/task-card';
import { tasks } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';

export default function DashboardPage() {
  const pendingTasks = tasks.filter((task) => task.status !== 'Completed' && task.status !== 'Rejected');
  
  return (
    <div className="flex flex-col h-full">
      <Tabs defaultValue="list" className="flex-1">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-tight">Assigned Tasks ({pendingTasks.length})</h2>
            <TabsList>
                <TabsTrigger value="list"><List className="w-4 h-4 mr-2" />List View</TabsTrigger>
                <TabsTrigger value="map"><Map className="w-4 h-4 mr-2" />Map View</TabsTrigger>
            </TabsList>
        </div>
        <TabsContent value="list">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pendingTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
          {pendingTasks.length === 0 && (
             <Alert className="max-w-md mx-auto text-center">
                <AlertTitle className="font-bold">All clear!</AlertTitle>
                <AlertDescription>
                    You have no pending tasks. Great job!
                </AlertDescription>
            </Alert>
          )}
        </TabsContent>
        <TabsContent value="map" className='h-[calc(100vh-200px)]'>
          <div className='w-full h-full rounded-lg bg-muted flex flex-col items-center justify-center text-center p-8'>
             <Map className="w-16 h-16 text-muted-foreground mb-4" />
             <h3 className="text-xl font-semibold">Map View Under Development</h3>
             <p className="text-muted-foreground mt-2 max-w-sm">This feature will show all your tasks on an interactive map. Stay tuned for updates!</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
