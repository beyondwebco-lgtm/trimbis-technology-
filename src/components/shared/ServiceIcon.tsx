import React from "react";
import {
  Headphones,
  MessageSquareText,
  Mail,
  TrendingUp,
  Layers,
  Code2,
  Award,
  Globe2,
  ShieldCheck,
  Maximize2,
  Handshake,
  Shield,
  Briefcase,
  Users,
  Lightbulb,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

export function ServiceIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: ServiceIconKey;
  className?: string;
}) {
  switch (icon) {
    case "headphones":
      return <Headphones className={className} strokeWidth={1.75} />;
    case "message-square":
      return <MessageSquareText className={className} strokeWidth={1.75} />;
    case "mail":
      return <Mail className={className} strokeWidth={1.75} />;
    case "trending-up":
      return <TrendingUp className={className} strokeWidth={1.75} />;
    case "layers":
      return <Layers className={className} strokeWidth={1.75} />;
    case "code-2":
      return <Code2 className={className} strokeWidth={1.75} />;
  }
}

export function FeatureIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "award":
      return <Award className={className} strokeWidth={1.75} />;
    case "globe":
      return <Globe2 className={className} strokeWidth={1.75} />;
    case "layers":
      return <Layers className={className} strokeWidth={1.75} />;
    case "shield-check":
      return <ShieldCheck className={className} strokeWidth={1.75} />;
    case "scaling":
      return <Maximize2 className={className} strokeWidth={1.75} />;
    case "handshake":
      return <Handshake className={className} strokeWidth={1.75} />;
    case "shield":
      return <Shield className={className} strokeWidth={1.75} />;
    case "briefcase":
      return <Briefcase className={className} strokeWidth={1.75} />;
    case "users":
      return <Users className={className} strokeWidth={1.75} />;
    case "lightbulb":
      return <Lightbulb className={className} strokeWidth={1.75} />;
    case "check-circle":
      return <CheckCircle2 className={className} strokeWidth={1.75} />;
    case "refresh-cw":
      return <RefreshCw className={className} strokeWidth={1.75} />;
    default:
      return <ShieldCheck className={className} strokeWidth={1.75} />;
  }
}
