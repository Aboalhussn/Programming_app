import {
  Accessibility, AppWindow, Atom, BadgeCheck, Blocks, BookOpen, Box, Braces, Brain, Brush, Bug, Car, ChartBar, CheckSquare, Code, Code2,
  Compass, Component, DoorOpen, Contrast, Cpu, Database, Eye, Feather, FileCode, Figma, FlaskConical, FolderTree, Frame, Gauge, GitBranch, Globe,
  Grid3x3, Hand, Hash, Layers, Layout, LayoutDashboard, LayoutGrid, LayoutTemplate, Lightbulb, ListChecks, Map, MessageSquare,
  Monitor, MousePointerClick, Move, Network, Package, Paintbrush, Palette, PenTool, Puzzle, Rocket, Route, Ruler, Search, Server,
  Settings2, Shapes, ShieldCheck, Smartphone, Sparkles, SquareStack, Target, Terminal, TestTube, Timer, Triangle, Type, Users, Wand2,
  Workflow, Wrench, Zap, Clapperboard, Briefcase, RefreshCw, Activity, Anchor, Repeat, Cloud, FormInput, Film, Gem, Sliders, Wind,
  MonitorSmartphone, Waypoints, ScanEye, UserCheck, ClipboardCheck, Fingerprint, Library, Presentation, Server as ServerIcon,
  Boxes, ListFilter, Brackets, FileType,
} from 'lucide-react';

// Curated map so we don't bundle all of lucide. Unknown names fall back to BookOpen.
const MAP = {
  Accessibility, AppWindow, Atom, BadgeCheck, Blocks, BookOpen, Box, Braces, Brain, Brush, Bug, Car, ChartBar, CheckSquare, Code, Code2,
  Compass, Component, DoorOpen, Contrast, Cpu, Database, Eye, Feather, FileCode, Figma, FlaskConical, FolderTree, Frame, Gauge, GitBranch, Globe,
  Grid3x3, Hand, Hash, Layers, Layout, LayoutDashboard, LayoutGrid, LayoutTemplate, Lightbulb, ListChecks, Map, MessageSquare,
  Monitor, MousePointerClick, Move, Network, Package, Paintbrush, Palette, PenTool, Puzzle, Rocket, Route, Ruler, Search, Server,
  Settings2, Shapes, ShieldCheck, Smartphone, Sparkles, SquareStack, Target, Terminal, TestTube, Timer, Triangle, Type, Users, Wand2,
  Workflow, Wrench, Zap, Clapperboard, Briefcase, RefreshCw, Activity, Anchor, Repeat, Cloud, FormInput, Film, Gem, Sliders, Wind,
  MonitorSmartphone, Waypoints, ScanEye, UserCheck, ClipboardCheck, Fingerprint, Library, Presentation, ServerIcon,
  Boxes, ListFilter, Brackets, FileType,
};
export default function Icon({ name, ...rest }) {
  const C = MAP[name] || BookOpen;
  return <C aria-hidden="true" {...rest} />;
}
