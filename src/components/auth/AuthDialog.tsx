import { useState } from "react";
import { z } from "zod";
import { Mail, Lock, User, Eye, EyeOff, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/AuthContext";
import { toast } from "@/hooks/use-toast";

interface AuthDialogProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}

const emailSchema = z.string().trim().email("Invalid email").max(255);
const passwordSchema = z.string().min(6, "Min 6 characters").max(128);
const nameSchema = z.string().trim().min(2, "Min 2 characters").max(60);

const AuthDialog = ({ open, onOpenChange }: AuthDialogProps) => {
  const { login, signup, resetPassword } = useAuth();
  const [tab, setTab] = useState<"login" | "signup" | "forgot">("login");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  // login
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // signup
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // forgot
  const [forgotEmail, setForgotEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const ev = emailSchema.safeParse(loginEmail);
    const pv = passwordSchema.safeParse(loginPassword);
    if (!ev.success || !pv.success) {
      toast({ title: "Invalid input", description: ev.error?.issues[0]?.message ?? pv.error?.issues[0]?.message, variant: "destructive" });
      return;
    }
    setLoading(true);
    const ok = await login(ev.data, pv.data);
    setLoading(false);
    if (ok) onOpenChange(false);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const nv = nameSchema.safeParse(name);
    const ev = emailSchema.safeParse(email);
    const pv = passwordSchema.safeParse(password);
    if (!nv.success || !ev.success || !pv.success) {
      toast({
        title: "Invalid input",
        description: nv.error?.issues[0]?.message ?? ev.error?.issues[0]?.message ?? pv.error?.issues[0]?.message,
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    const ok = await signup(nv.data, ev.data, pv.data);
    setLoading(false);
    if (ok) onOpenChange(false);
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    const ev = emailSchema.safeParse(forgotEmail);
    const pv = passwordSchema.safeParse(newPassword);
    if (!ev.success || !pv.success) {
      toast({ title: "Invalid input", description: ev.error?.issues[0]?.message ?? pv.error?.issues[0]?.message, variant: "destructive" });
      return;
    }
    setLoading(true);
    const ok = await resetPassword(ev.data, pv.data);
    setLoading(false);
    if (ok) setTab("login");
  };

  const titles = {
    login: { t: "Welcome back", d: "Sign in to access your orders, wishlist and more." },
    signup: { t: "Create your account", d: "Join Sarah Fashion for a personalised shopping experience." },
    forgot: { t: "Reset password", d: "Enter your email and choose a new password." },
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden border-border/60">
        {/* Decorative header */}
        <div className="relative bg-gradient-to-br from-primary via-primary to-primary/80 px-6 pt-8 pb-10 text-primary-foreground">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_hsl(var(--gold))_0%,_transparent_60%)]" />
          <div className="relative flex flex-col items-center text-center space-y-2">
            <div className="h-12 w-12 rounded-full bg-gold/95 text-primary flex items-center justify-center shadow-lg ring-4 ring-primary-foreground/10">
              <Sparkles className="h-6 w-6" />
            </div>
            <DialogHeader className="space-y-1">
              <DialogTitle className="font-heading text-2xl text-primary-foreground">
                {titles[tab].t}
              </DialogTitle>
              <DialogDescription className="text-primary-foreground/80 text-sm">
                {titles[tab].d}
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        <div className="px-6 pb-6 -mt-4">
          <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)} className="w-full">
            <TabsList className="grid grid-cols-3 w-full bg-muted/70 rounded-full p-1 h-11">
              <TabsTrigger value="login" className="rounded-full data-[state=active]:bg-background data-[state=active]:shadow">Login</TabsTrigger>
              <TabsTrigger value="signup" className="rounded-full data-[state=active]:bg-background data-[state=active]:shadow">Sign up</TabsTrigger>
              <TabsTrigger value="forgot" className="rounded-full text-xs data-[state=active]:bg-background data-[state=active]:shadow">Forgot</TabsTrigger>
            </TabsList>

            {/* LOGIN */}
            <TabsContent value="login" className="mt-5">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="lemail" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="lemail" type="email" autoComplete="email" placeholder="you@example.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required className="pl-10 h-11" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="lpw" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Password</Label>
                    <button type="button" onClick={() => setTab("forgot")} className="text-xs text-gold hover:underline font-medium">Forgot?</button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="lpw" type={showPw ? "text" : "password"} autoComplete="current-password" placeholder="••••••••" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required className="pl-10 pr-10 h-11" />
                    <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 bg-gold hover:bg-gold/90 text-primary font-semibold shadow-md" disabled={loading}>
                  {loading ? "Signing in..." : "Sign in"}
                </Button>
                <div className="relative py-1">
                  <Separator />
                  <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-background px-2 text-[10px] uppercase tracking-widest text-muted-foreground">or</span>
                </div>
                <p className="text-center text-sm text-muted-foreground">
                  New here?{" "}
                  <button type="button" onClick={() => setTab("signup")} className="text-gold hover:underline font-medium">Create an account</button>
                </p>
              </form>
            </TabsContent>

            {/* SIGNUP */}
            <TabsContent value="signup" className="mt-5">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="sname" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Full name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="sname" placeholder="Sarah Khan" value={name} onChange={(e) => setName(e.target.value)} required className="pl-10 h-11" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="semail" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="semail" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="pl-10 h-11" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="spw" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="spw" type={showPw ? "text" : "password"} autoComplete="new-password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required className="pl-10 pr-10 h-11" />
                    <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 bg-gold hover:bg-gold/90 text-primary font-semibold shadow-md" disabled={loading}>
                  {loading ? "Creating..." : "Create account"}
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                  By signing up you agree to our Terms & Privacy Policy.
                </p>
              </form>
            </TabsContent>

            {/* FORGOT */}
            <TabsContent value="forgot" className="mt-5">
              <form onSubmit={handleForgot} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="femail" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="femail" type="email" placeholder="you@example.com" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} required className="pl-10 h-11" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="fnew" className="text-xs font-medium text-muted-foreground uppercase tracking-wide">New password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="fnew" type={showPw ? "text" : "password"} placeholder="At least 6 characters" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required className="pl-10 pr-10 h-11" />
                    <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full h-11 bg-gold hover:bg-gold/90 text-primary font-semibold shadow-md" disabled={loading}>
                  {loading ? "Updating..." : "Update password"}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Remembered it?{" "}
                  <button type="button" onClick={() => setTab("login")} className="text-gold hover:underline font-medium">Back to sign in</button>
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
