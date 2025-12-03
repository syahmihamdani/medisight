import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Users, UserPlus, LogOut as LeaveIcon, Check, X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Alert, AlertDescription } from './ui/alert';

interface Group {
  id: string;
  name: string;
  description: string;
  joinCode: string;
}

interface GroupJoinProps {
  currentGroup?: Group;
  onJoinGroup?: (groupCode: string) => Promise<void> | void;
  onLeaveGroup?: () => Promise<void> | void;
  isLoading?: boolean;
  serverError?: string;
}

export function GroupJoin({ currentGroup, onJoinGroup, onLeaveGroup, isLoading, serverError }: GroupJoinProps) {
  const [joinCode, setJoinCode] = useState('');
  const [showJoinDialog, setShowJoinDialog] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleJoin = async () => {
    setError('');
    setSuccess('');
    
    if (!joinCode.trim()) {
      setError('Please enter a join code');
      return;
    }

    if (!onJoinGroup) {
      setError('Joining is not available right now.');
      return;
    }

    try {
      setIsSubmitting(true);
      await onJoinGroup(joinCode.toUpperCase());
      setSuccess('Successfully joined the group!');
      setTimeout(() => {
        setShowJoinDialog(false);
        setJoinCode('');
        setSuccess('');
      }, 1200);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to join group. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLeave = async () => {
    if (!onLeaveGroup) return;
    try {
      setIsSubmitting(true);
      await onLeaveGroup();
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to leave group');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#4FC3F7]" />
          Research Group
        </CardTitle>
        <CardDescription>Join a lecturer's research group to contribute your data</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentGroup ? (
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-[#4FC3F7]/10 to-[#A5D6A7]/10 rounded-lg border border-[#4FC3F7]/20">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-[#4FC3F7] text-white">Active</Badge>
                  </div>
                  <h4 className="font-medium text-lg mb-1">{currentGroup.name}</h4>
                  <p className="text-sm text-gray-600">{currentGroup.description}</p>
                </div>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
              onClick={handleLeave}
              disabled={isSubmitting || isLoading}
            >
              <LeaveIcon className="w-4 h-4 mr-2" />
              {isSubmitting ? 'Removing...' : 'Leave Group'}
            </Button>
            <p className="text-xs text-gray-500 text-center">
              Your health data will be shared anonymously with the group researcher
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 text-center">
              <Users className="w-12 h-12 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600 mb-1">Not in any group</p>
              <p className="text-xs text-gray-500">Join a research group to participate in studies</p>
            </div>
            
            <Dialog open={showJoinDialog} onOpenChange={(value) => {
              if (!value) {
                setError('');
                setSuccess('');
                setJoinCode('');
              }
              setShowJoinDialog(value);
            }}>
              <DialogTrigger asChild>
                <Button className="w-full bg-gradient-to-r from-[#4FC3F7] to-[#A5D6A7] text-white hover:opacity-90" disabled={isLoading}>
                  <UserPlus className="w-4 h-4 mr-2" />
                  {isLoading ? 'Loading...' : 'Join a Group'}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Join Research Group</DialogTitle>
                  <DialogDescription>
                    Enter the join code provided by your lecturer or researcher
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  {error && (
                    <Alert className="border-red-200 bg-red-50">
                      <X className="w-4 h-4 text-red-600" />
                      <AlertDescription className="text-red-800">{error}</AlertDescription>
                    </Alert>
                  )}
                  {success && (
                    <Alert className="border-green-200 bg-green-50">
                      <Check className="w-4 h-4 text-green-600" />
                      <AlertDescription className="text-green-800">{success}</AlertDescription>
                    </Alert>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="joinCode">Join Code</Label>
                    <Input
                      id="joinCode"
                      placeholder="e.g., CS2025"
                      value={joinCode}
                      onChange={(e) => {
                        setJoinCode(e.target.value.toUpperCase());
                        setError('');
                      }}
                      className="uppercase"
                      maxLength={10}
                    />
                    <p className="text-xs text-gray-500">
                      Ask your lecturer for the group join code
                    </p>
                  </div>
                  <Button 
                    onClick={handleJoin} 
                    className="w-full bg-[#4FC3F7] hover:bg-[#4FC3F7]/90 text-white"
                    disabled={!joinCode.trim() || !!success || isSubmitting}
                  >
                    {success ? (
                      <>
                        <Check className="w-4 h-4 mr-2" />
                        Joined Successfully
                      </>
                    ) : isSubmitting ? (
                      "Joining..."
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Join Group
                      </>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <div className="pt-2 border-t">
              <p className="text-xs text-gray-600 mb-2">Benefits of joining:</p>
              <ul className="text-xs text-gray-500 space-y-1 ml-4">
                <li>• Contribute to research studies</li>
                <li>• Anonymous data sharing</li>
                <li>• Help advance health science</li>
              </ul>
            </div>
          </div>
        )}
        {serverError && (
          <p className="text-xs text-red-600">{serverError}</p>
        )}
      </CardContent>
    </Card>
  );
}
