import React, { useState } from 'react';
import { useModalStore } from '../store/useModalStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription } from './ui/drawer';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

export function GlobalModals() {
  const { activeModal, comingSoonMessage, closeModal } = useModalStore();

  // Form states
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleStartFreeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      closeModal();
      setIsSubmitted(false);
      setEmail('');
    }, 3000);
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      closeModal();
      setIsSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 3000);
  };

  return (
    <>
      {/* 1. Start Free Modal */}
      <Dialog open={activeModal === 'startFree'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-xl border-white/10">
          <DialogHeader>
            <DialogTitle className="text-xl sm:text-2xl font-semibold tracking-tight">Get Started with Alpha Finance Solutions</DialogTitle>
            <DialogDescription className="text-muted-foreground/80 mt-2">
              Alpha Finance Solutions is currently in private beta. We're onboarding teams selectively to ensure a high-quality experience.
            </DialogDescription>
          </DialogHeader>
          
          {!isSubmitted ? (
            <form onSubmit={handleStartFreeSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@company.com" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-white/10 focus-visible:ring-primary"
                />
              </div>
              <Button type="submit" className="w-full" variant="hero">
                Request Access
              </Button>
            </form>
          ) : (
            <div className="py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 className="text-lg font-medium">You're on the list.</h3>
              <p className="text-muted-foreground mt-2">We'll reach out soon.</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 2. Consult Modal */}
      <Dialog open={activeModal === 'consult'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="sm:max-w-lg bg-background/95 backdrop-blur-xl border-white/10">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold tracking-tight">Book a Strategy Call</DialogTitle>
            <DialogDescription className="text-base mt-2 opacity-80">
              Our team will help you optimize your revenue pipeline and identify growth opportunities.
            </DialogDescription>
          </DialogHeader>
          
          {!isSubmitted ? (
            <form onSubmit={handleConsultSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input 
                    id="name" 
                    placeholder="John Doe" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-white/5 border-white/10 focus-visible:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="consult-email">Email</Label>
                  <Input 
                    id="consult-email" 
                    type="email" 
                    placeholder="you@company.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-white/5 border-white/10 focus-visible:ring-primary"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your current pipeline challenges..." 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-white/5 border-white/10 focus-visible:ring-primary min-h-[100px]"
                />
              </div>
              <Button type="submit" className="w-full" variant="hero">
                Submit Request
              </Button>
            </form>
          ) : (
            <div className="py-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h3 className="text-lg font-medium">Request Received</h3>
              <p className="text-muted-foreground mt-2">We'll be in touch shortly to schedule your call.</p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 3. Demo Modal */}
      <Dialog open={activeModal === 'demo'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-xl border-white/10 text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold tracking-tight text-center">Live Product Demo</DialogTitle>
            <DialogDescription className="text-base mt-2 opacity-80 text-center">
              Interactive product demos are currently being finalized. A full walkthrough will be available soon.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 flex flex-col items-center gap-4">
            <span className="rounded-full px-3 py-1 text-xs font-medium bg-primary/20 text-primary">
              Coming Soon
            </span>
            <Button disabled className="w-full opacity-50 cursor-not-allowed" variant="heroSecondary">
              Watch Demo
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* 4. Docs Drawer */}
      <Drawer open={activeModal === 'docs'} onOpenChange={(open) => !open && closeModal()} direction="right">
        <DrawerContent className="h-screen top-0 right-0 left-auto mt-0 w-[400px] rounded-none border-l border-white/10 bg-background/95 backdrop-blur-xl">
          <DrawerHeader className="text-left">
            <DrawerTitle className="text-2xl font-semibold tracking-tight">Documentation</DrawerTitle>
            <DrawerDescription className="text-base mt-2 opacity-80">
              Full developer and product documentation is currently under construction.
            </DrawerDescription>
          </DrawerHeader>
          <div className="p-4 flex flex-col gap-6 mt-4">
            {['Getting Started', 'API Reference', 'Guides'].map((section) => (
              <div key={section} className="flex flex-col gap-2">
                <h4 className="font-medium text-lg">{section}</h4>
                <div className="flex items-center gap-3">
                  <Button disabled variant="outline" className="w-full justify-start opacity-50 cursor-not-allowed border-white/10 bg-white/5">
                    Read Docs
                  </Button>
                  <span className="rounded-full px-3 py-1 text-xs font-medium bg-primary/20 text-primary whitespace-nowrap">
                    Coming Soon
                  </span>
                </div>
              </div>
            ))}
          </div>
        </DrawerContent>
      </Drawer>

      {/* 5. Pipeline Studio Modal */}
      <Dialog open={activeModal === 'pipelineStudio'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-xl border-white/10 text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold tracking-tight text-center">Pipeline Studio (Beta)</DialogTitle>
            <DialogDescription className="text-base mt-2 opacity-80 text-center">
              This feature is currently in beta and will be rolled out soon.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 flex flex-col items-center gap-4">
            <Button variant="hero" onClick={() => {
              closeModal();
              setTimeout(() => useModalStore.getState().openModal('startFree'), 300);
            }} className="w-full">
              Join Beta Waitlist
            </Button>
            <p className="text-muted-foreground text-sm mt-2">Limited access</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* 6. Generic Coming Soon Modal */}
      <Dialog open={activeModal === 'comingSoon'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="sm:max-w-md bg-background/95 backdrop-blur-xl border-white/10 text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl font-semibold tracking-tight text-center">Coming Soon</DialogTitle>
            <DialogDescription className="text-base mt-2 opacity-80 text-center">
              {comingSoonMessage || "Section coming soon. We're expanding Alpha Finance Solutions rapidly."}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-6 flex justify-center">
            <span className="rounded-full px-3 py-1 text-xs font-medium bg-primary/20 text-primary">
              In Development
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
