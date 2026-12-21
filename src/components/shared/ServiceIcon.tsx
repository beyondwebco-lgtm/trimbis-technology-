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
  Eye,
  Coins,
  Cpu,
  MessageCircle,
  Lock,
  KeyRound,
  FileCheck2,
  GraduationCap,
  Landmark,
  ShoppingBag,
  HeartPulse,
  Radio,
  Plane,
  Truck,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";
import type { IndustryIconKey } from "@/data/industries";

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

export function IndustryIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: IndustryIconKey;
  className?: string;
}) {
  switch (icon) {
    case "landmark":
      return <Landmark className={className} strokeWidth={1.75} />;
    case "shopping-bag":
      return <ShoppingBag className={className} strokeWidth={1.75} />;
    case "heart-pulse":
      return <HeartPulse className={className} strokeWidth={1.75} />;
    case "radio":
      return <Radio className={className} strokeWidth={1.75} />;
    case "plane":
      return <Plane className={className} strokeWidth={1.75} />;
    case "cpu":
      return <Cpu className={className} strokeWidth={1.75} />;
    case "truck":
      return <Truck className={className} strokeWidth={1.75} />;
    case "headset":
      return <Headphones className={className} strokeWidth={1.75} />;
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
    case "eye":
      return <Eye className={className} strokeWidth={1.75} />;
    case "coins":
      return <Coins className={className} strokeWidth={1.75} />;
    case "cpu":
      return <Cpu className={className} strokeWidth={1.75} />;
    case "message-circle":
      return <MessageCircle className={className} strokeWidth={1.75} />;
    case "lock":
      return <Lock className={className} strokeWidth={1.75} />;
    case "key-round":
      return <KeyRound className={className} strokeWidth={1.75} />;
    case "file-check":
      return <FileCheck2 className={className} strokeWidth={1.75} />;
    case "trending-up":
      return <TrendingUp className={className} strokeWidth={1.75} />;
    case "graduation-cap":
      return <GraduationCap className={className} strokeWidth={1.75} />;
    default:
      return <ShieldCheck className={className} strokeWidth={1.75} />;
  }
}
