import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { User, Bell, Shield, Palette, Globe, HelpCircle } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

const settingsSections = [
  {
    id: "profile",
    icon: User,
    title: "Profile Settings",
    description: "Manage your personal information and preferences",
  },
  {
    id: "notifications",
    icon: Bell,
    title: "Notifications",
    description: "Configure how you receive alerts and updates",
  },
  {
    id: "security",
    icon: Shield,
    title: "Security",
    description: "SSO, RBAC, and account security settings",
  },
  {
    id: "appearance",
    icon: Palette,
    title: "Appearance",
    description: "Customize the look and feel of your dashboard",
  },
  {
    id: "language",
    icon: Globe,
    title: "Language & Region",
    description: "Set your preferred language and regional settings",
  },
  {
    id: "help",
    icon: HelpCircle,
    title: "Help & Support",
    description: "Get help and contact support",
  },
];

const Settings = () => {
  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account and application preferences
        </p>
      </div>

      <div className="grid gap-4 max-w-3xl">
        {settingsSections.map((section) => (
          <div
            key={section.id}
            className="glass-card rounded-2xl p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <section.icon className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{section.title}</h3>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </div>
              {section.id === "notifications" && (
                <Switch defaultChecked />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Enterprise Features Placeholder */}
      <div className="mt-8 p-6 rounded-2xl border-2 border-dashed border-accent/30 bg-accent/5 max-w-3xl">
        <div className="flex items-center gap-3 mb-3">
          <Shield className="h-5 w-5 text-accent" />
          <span className="text-sm font-medium text-accent uppercase tracking-wider">
            Enterprise Features
          </span>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          SSO & Advanced Security
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          Enable Single Sign-On (SSO) and Role-Based Access Control (RBAC) for enterprise-grade security. Contact your administrator to configure.
        </p>
        <Button variant="outline" size="sm">
          Configure SSO
        </Button>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
