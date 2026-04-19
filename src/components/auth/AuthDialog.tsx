import { useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">
            {tab === "login" ? "Welcome back" : tab === "signup" ? "Create account" : "Reset password"}
          </DialogTitle>
          <DialogDescription>
            {tab === "login"
              ? "Sign in to access your orders and saved items."
              : tab === "signup"
              ? "Join Sarah Fashion to save your wishlist and track orders."
              : "Enter your email and a new password."}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign up</TabsTrigger>
            <TabsTrigger value="forgot">Forgot</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="lemail">Email</Label>
                <Input id="lemail" type="email" autoComplete="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lpw">Password</Label>
                <Input id="lpw" type="password" autoComplete="current-password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-primary-foreground" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="sname">Full name</Label>
                <Input id="sname" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="semail">Email</Label>
                <Input id="semail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="spw">Password</Label>
                <Input id="spw" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-primary-foreground" disabled={loading}>
                {loading ? "Creating..." : "Create account"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="forgot">
            <form onSubmit={handleForgot} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="femail">Email</Label>
                <Input id="femail" type="email" value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fnew">New password</Label>
                <Input id="fnew" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full bg-gold hover:bg-gold/90 text-primary-foreground" disabled={loading}>
                {loading ? "Updating..." : "Update password"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
