import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Users, UserPlus, LogOut as LeaveIcon, Check, X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Alert, AlertDescription } from './ui/alert';
import { useLanguage } from '../i18n';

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
  const { t } = useLanguage();

  const handleJoin = async () => {
    setError('');
    setSuccess('');
    
    if (!joinCode.trim()) {
      setError(t("group.pleaseEnterCode"));
      return;
    }

    if (!onJoinGroup) {
      setError(t("group.joiningNotAvailable"));
      return;
    }

    try {
      setIsSubmitting(true);
      await onJoinGroup(joinCode.toUpperCase());
      setSuccess(t("group.joinedSuccess"));
      setTimeout(() => {
        setShowJoinDialog(false);
        setJoinCode('');
        setSuccess('');
      }, 1200);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError(t("group.failedJoin"));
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
        setError(t("group.failedLeave"));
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
          {t("group.researchGroup")}
        </CardTitle>
        <CardDescription>{t("group.joinDesc")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentGroup ? (
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-[#4FC3F7]/10 to-[#A5D6A7]/10 rounded-lg border border-[#4FC3F7]/20">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-[#4FC3F7] text-white">{t("group.active")}</Badge>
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
              {isSubmitting ? t("group.removing") : t("group.leaveGroup")}
            </Button>
            <p className="text-xs text-gray-500 text-center">
              {t("group.dataSharedAnon")}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 text-center">
              <Users className="w-12 h-12 mx-auto text-gray-400 mb-2" />
              <p className="text-sm text-gray-600 mb-1">{t("group.notInGroup")}</p>
              <p className="text-xs text-gray-500">{t("group.joinToParticipate")}</p>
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
                  {isLoading ? t("common.loading") : t("group.joinAGroup")}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t("group.joinResearchGroup")}</DialogTitle>
                  <DialogDescription>
                    {t("group.enterJoinCode")}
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
                    <Label htmlFor="joinCode">{t("group.joinCode")}</Label>
                    <Input
                      id="joinCode"
                      placeholder={t("group.joinCodePlaceholder")}
                      value={joinCode}
                      onChange={(e) => {
                        setJoinCode(e.target.value.toUpperCase());
                        setError('');
                      }}
                      className="uppercase"
                      maxLength={10}
                    />
                    <p className="text-xs text-gray-500">
                      {t("group.askLecturer")}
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
                        {t("group.joinedSuccessfully")}
                      </>
                    ) : isSubmitting ? (
                      t("group.joining")
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 mr-2" />
                        {t("group.joinGroupBtn")}
                      </>
                    )}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <div className="pt-2 border-t">
              <p className="text-xs text-gray-600 mb-2">{t("group.benefitsTitle")}</p>
              <ul className="text-xs text-gray-500 space-y-1 ml-4">
                <li>• {t("group.benefit1")}</li>
                <li>• {t("group.benefit2")}</li>
                <li>• {t("group.benefit3")}</li>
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
