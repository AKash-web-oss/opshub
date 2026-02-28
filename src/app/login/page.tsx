'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = React.useState<'id' | 'otp'>('id');
  const [employeeId, setEmployeeId] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const handleIdSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (employeeId) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep('otp');
      }, 1000);
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="w-full h-screen lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="hidden bg-muted lg:block">
        <Image
          src="https://picsum.photos/seed/madurai-street/1280/1920"
          alt="Image"
          width="1920"
          height="1080"
          data-ai-hint="sanitation worker"
          className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <Logo />
            <h1 className="text-3xl font-bold mt-4">Worker Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your employee ID to receive an OTP
            </p>
          </div>
          {step === 'id' ? (
            <form onSubmit={handleIdSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Employee ID</CardTitle>
                  <CardDescription>Enter your official employee ID.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="employee-id">Employee ID</Label>
                      <Input
                        id="employee-id"
                        type="text"
                        placeholder="e.g., CM-12345"
                        required
                        value={employeeId}
                        onChange={(e) => setEmployeeId(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Send OTP
                  </Button>
                </CardFooter>
              </Card>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit}>
              <Card>
                <CardHeader>
                  <CardTitle>Enter OTP</CardTitle>
                  <CardDescription>
                    An OTP has been sent to your registered mobile number.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="otp">One-Time Password</Label>
                      <Input
                        id="otp"
                        type="text"
                        placeholder="e.g., 123456"
                        required
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        disabled={isLoading}
                      />
                    </div>
                    <Button
                      variant="link"
                      className="px-0"
                      type="button"
                      onClick={() => setStep('id')}
                      disabled={isLoading}
                    >
                      Use a different Employee ID?
                    </Button>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Login
                  </Button>
                </CardFooter>
              </Card>
            </form>
          )}
          <p className="px-8 text-center text-sm text-muted-foreground">
            By logging in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
