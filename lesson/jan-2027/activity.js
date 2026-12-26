import { offlineSource, downloadFailed } from './download.js'
(()=>{"use strict";
const icons={"ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","ArrowDown":"<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>","ArrowUpRight":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","ArrowUpDown":"<path d=\"m21 16-4 4-4-4\"/><path d=\"M17 20V4\"/><path d=\"m3 8 4-4 4 4\"/><path d=\"M7 4v16\"/>","CircleCheck":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>","CircleHelp":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","Lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>","Utensils":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>","Play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","GraduationCap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","Calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","FolderOpen":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>","FileDown":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3 3 3-3\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","Repeat2":"<path d=\"m2 9 3-3 3 3\"/><path d=\"M13 18H7a2 2 0 0 1-2-2V6\"/><path d=\"m22 15-3 3-3-3\"/><path d=\"M11 6h6a2 2 0 0 1 2 2v10\"/>","MapPin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>","Pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","Link":"<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>","Network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>","ImageDown":"<path d=\"M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21\"/><path d=\"m14 19 3 3v-5.5\"/><path d=\"m17 22 3-3\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/>","Users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","Shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>","PenLine":"<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/>","Hand":"<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\"/><path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\"/><path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","Copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","Download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>","ExternalLink":"<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","SlidersHorizontal":"<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"/><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"/><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"/><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"/><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"/>","CloudRain":"<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>","Route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","Accessibility":"<circle cx=\"16\" cy=\"4\" r=\"1\"/><path d=\"m18 19 1-7-6 1\"/><path d=\"m5 8 3-3 5.5 3-2.36 3.5\"/><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\"/><path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\"/>","Footprints":"<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","BadgeCheck":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\"/>","MoveRight":"<path d=\"M18 8L22 12L18 16\"/><path d=\"M2 12H22\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","School":"<path d=\"M14 22v-4a2 2 0 1 0-4 0v4\"/><path d=\"m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10\"/><path d=\"M18 5v17\"/><path d=\"m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6\"/><path d=\"M6 5v17\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/>","Sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>","UserRound":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","Heart":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>","Trophy":"<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"/>","ListFilter":"<path d=\"M3 6h18\"/><path d=\"M7 12h10\"/><path d=\"M10 18h4\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","Target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>","MessageCircle":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/>","Clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>","FlaskConical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>","BookOpenCheck":"<path d=\"M12 21V7\"/><path d=\"m16 12 2 2 4-4\"/><path d=\"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3\"/>","Share2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","Sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","Star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","ChartColumn":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","FileText":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","NotebookTabs":"<path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><path d=\"M15 2v20\"/><path d=\"M15 7h5\"/><path d=\"M15 12h5\"/><path d=\"M15 17h5\"/>","MessageSquare":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","Send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/><path d=\"m21.854 2.147-10.94 10.939\"/>","Info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","RefreshCw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","Ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","Search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","NotepadText":"<path d=\"M8 2v4\"/><path d=\"M12 2v4\"/><path d=\"M16 2v4\"/><rect width=\"16\" height=\"18\" x=\"4\" y=\"4\" rx=\"2\"/><path d=\"M8 10h6\"/><path d=\"M8 14h8\"/><path d=\"M8 18h5\"/>","TriangleAlert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","House":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","TrainFront":"<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/><path d=\"m9 15-1-1\"/><path d=\"m15 15 1-1\"/><path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/><path d=\"m8 19-2 3\"/><path d=\"m16 19 2 3\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","Shapes":"<path d=\"M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"3.5\"/>","TabletSmartphone":"<rect width=\"10\" height=\"14\" x=\"3\" y=\"8\" rx=\"2\"/><path d=\"M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4\"/><path d=\"M8 18h.01\"/>","BadgeHelp":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><line x1=\"12\" x2=\"12.01\" y1=\"17\" y2=\"17\"/>","List":"<path d=\"M3 12h.01\"/><path d=\"M3 18h.01\"/><path d=\"M3 6h.01\"/><path d=\"M8 12h13\"/><path d=\"M8 18h13\"/><path d=\"M8 6h13\"/>","Megaphone":"<path d=\"m3 11 18-5v12L3 14v-3z\"/><path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\"/>","Printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","Calculator":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"/><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"/><path d=\"M16 10h.01\"/><path d=\"M12 10h.01\"/><path d=\"M8 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M8 14h.01\"/><path d=\"M12 18h.01\"/><path d=\"M8 18h.01\"/>","ArrowLeftRight":"<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>","Volume2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/><path d=\"M16 9a5 5 0 0 1 0 6\"/><path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\"/>","Mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/>","EyeOff":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","Undo2":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>","Dices":"<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\"/><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\"/><path d=\"M6 18h.01\"/><path d=\"M10 14h.01\"/><path d=\"M15 6h.01\"/><path d=\"M18 9h.01\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","Minus":"<path d=\"M5 12h14\"/>","Maximize2":"<polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" x2=\"14\" y1=\"3\" y2=\"10\"/><line x1=\"3\" x2=\"10\" y1=\"21\" y2=\"14\"/>","Move":"<path d=\"M12 2v20\"/><path d=\"m15 19-3 3-3-3\"/><path d=\"m19 9 3 3-3 3\"/><path d=\"M2 12h20\"/><path d=\"m5 9-3 3 3 3\"/><path d=\"m9 5 3-3 3 3\"/>","Armchair":"<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\"/><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","Shrink":"<path d=\"m15 15 6 6m-6-6v4.8m0-4.8h4.8\"/><path d=\"M9 19.8V15m0 0H4.2M9 15l-6 6\"/><path d=\"M15 4.2V9m0 0h4.8M15 9l6-6\"/><path d=\"M9 4.2V9m0 0H4.2M9 9 3 3\"/>","Expand":"<path d=\"m21 21-6-6m6 6v-4.8m0 4.8h-4.8\"/><path d=\"M3 16.2V21m0 0h4.8M3 21l6-6\"/><path d=\"M21 7.8V3m0 0h-4.8M21 3l-6 6\"/><path d=\"M3 7.8V3m0 0h4.8M3 3l6 6\"/>","CirclePlus":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 12h8\"/><path d=\"M12 8v8\"/>","UserRoundPlus":"<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M19 16v6\"/><path d=\"M22 19h-6\"/>","PanelTop":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/>","UserRoundCheck":"<path d=\"M2 21a8 8 0 0 1 13.292-6\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"m16 19 2 2 4-4\"/>","SwitchCamera":"<path d=\"M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5\"/><path d=\"M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m18 22-3-3 3-3\"/><path d=\"m6 2 3 3-3 3\"/>","Waypoints":"<circle cx=\"12\" cy=\"4.5\" r=\"2.5\"/><path d=\"m10.2 6.3-3.9 3.9\"/><circle cx=\"4.5\" cy=\"12\" r=\"2.5\"/><path d=\"M7 12h10\"/><circle cx=\"19.5\" cy=\"12\" r=\"2.5\"/><path d=\"m13.8 17.7 3.9-3.9\"/><circle cx=\"12\" cy=\"19.5\" r=\"2.5\"/>","ZoomIn":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","ZoomOut":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","HousePlus":"<path d=\"M13.22 2.416a2 2 0 0 0-2.511.057l-7 5.999A2 2 0 0 0 3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7.354\"/><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M15 6h6\"/><path d=\"M18 3v6\"/>","Save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","AudioLines":"<path d=\"M2 10v3\"/><path d=\"M6 6v11\"/><path d=\"M10 3v18\"/><path d=\"M14 8v7\"/><path d=\"M18 5v13\"/><path d=\"M22 10v3\"/>","MessageCircleQuestion":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","CircleX":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","CornerDownRight":"<polyline points=\"15 10 20 15 15 20\"/><path d=\"M4 4v7a4 4 0 0 0 4 4h12\"/>","ArrowDownRight":"<path d=\"m7 7 10 10\"/><path d=\"M17 7v10H7\"/>","SendToBack":"<rect x=\"14\" y=\"14\" width=\"8\" height=\"8\" rx=\"2\"/><rect x=\"2\" y=\"2\" width=\"8\" height=\"8\" rx=\"2\"/><path d=\"M7 14v1a2 2 0 0 0 2 2h1\"/><path d=\"M14 7h1a2 2 0 0 1 2 2v1\"/>","BringToFront":"<rect x=\"8\" y=\"8\" width=\"8\" height=\"8\" rx=\"2\"/><path d=\"M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2\"/><path d=\"M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2\"/>","Brush":"<path d=\"m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08\"/><path d=\"M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z\"/>","Palette":"<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/>","Eraser":"<path d=\"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21\"/><path d=\"M22 21H7\"/><path d=\"m5 11 9 9\"/>","Redo2":"<path d=\"m15 14 5-5-5-5\"/><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13\"/>","Trash2":"<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>","Sticker":"<path d=\"M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z\"/><path d=\"M14 3v4a2 2 0 0 0 2 2h4\"/><path d=\"M8 13h.01\"/><path d=\"M16 13h.01\"/><path d=\"M10 16s.8 1 2 1c1.3 0 2-1 2-1\"/>","ImagePlus":"<path d=\"M16 5h6\"/><path d=\"M19 2v6\"/><path d=\"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/>","Images":"<path d=\"M18 22H4a2 2 0 0 1-2-2V6\"/><path d=\"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18\"/><circle cx=\"12\" cy=\"8\" r=\"2\"/><rect width=\"16\" height=\"16\" x=\"6\" y=\"2\" rx=\"2\"/>","Upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"/>","RotateCw":"<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/>","Grid2x2":"<path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","Link2":"<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/>","Unlink":"<path d=\"m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71\"/><path d=\"m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71\"/><line x1=\"8\" x2=\"8\" y1=\"2\" y2=\"5\"/><line x1=\"2\" x2=\"5\" y1=\"8\" y2=\"8\"/><line x1=\"16\" x2=\"16\" y1=\"19\" y2=\"22\"/><line x1=\"19\" x2=\"22\" y1=\"16\" y2=\"16\"/>","Square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/>","Scan":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/>","Smile":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>","LockKeyhole":"<circle cx=\"12\" cy=\"16\" r=\"1\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/>","ChevronsDown":"<path d=\"m7 6 5 5 5-5\"/><path d=\"m7 13 5 5 5-5\"/>","ChevronUp":"<path d=\"m18 15-6-6-6 6\"/>"};
const studentExample={"format":"dd365-family","page":{"v":1,"shape":"tall","theme":"harbour","title":"小晴的家族樹","message":"我最喜歡星期日和婆婆一起喝茶！","nodes":[{"name":"小晴","art":"data:image/png;base64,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","tint":0,"id":1,"x":323.2358490566038,"y":989.55},{"name":"媽咪","art":7,"tint":1,"id":2,"x":323.2358490566038,"y":679.05},{"name":"婆婆","art":13,"tint":2,"id":3,"x":540,"y":368.54999999999995},{"name":"舅父","art":8,"tint":3,"id":4,"x":756.7641509433962,"y":679.05},{"name":"哥哥","art":20,"tint":4,"id":5,"x":756.7641509433962,"y":989.55}],"edges":[{"a":2,"b":1,"kind":"parent"},{"a":3,"b":2,"kind":"parent"},{"a":3,"b":4,"kind":"parent"},{"a":2,"b":5,"kind":"parent"}],"stamps":[{"id":6,"art":"data:image/png;base64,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","width":166,"turn":-11,"x":243.02559047814026,"y":361.81710061062586},{"id":7,"art":11,"width":172,"turn":8,"x":819.7349993199869,"y":348.3105263013518},{"id":8,"art":1,"width":104,"turn":-8,"x":550.8149615467688,"y":657.4605225980952},{"id":9,"art":13,"width":152,"turn":5,"x":532.4668060429065,"y":1017.9223804259568},{"id":10,"art":8,"width":122,"turn":-9,"x":108.02681474555956,"y":1004.4223433933901},{"id":11,"art":3,"width":116,"turn":12,"x":972.0149504369988,"y":982.8342086277651}],"strokes":[{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[129.6,329.4],[109.1,306.5]]},{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[131.8,353.7],[104.8,349.7]]},{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[928.8,317.3],[949.3,294.3]]},{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[931,341.6],[953.6,337.5]]},{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[496.8,608.8],[476.3,585.9]]},{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[499,633.2],[472,629.1]]},{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[594,588.6],[614.5,565.6]]},{"frame":"tall","color":"#f08827","width":12,"erase":false,"pts":[[596.2,612.9],[618.8,608.8]]}],"size":1,"manual":false}};
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s))
const esc = (x) =>
  String(x ?? '').replace(
    /[&<>'"]/g,
    (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[k],
  )
const logo =
  '<svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true"><g fill="currentColor" transform="rotate(45 16 16)"><rect x="5" y="5" width="10" height="10" rx="2"/><rect x="17" y="5" width="10" height="10" rx="2" opacity=".64"/><rect x="5" y="17" width="10" height="10" rx="2" opacity=".81"/><rect x="17" y="17" width="10" height="10" rx="2"/></g></svg>'
const ic = (n, size = 20) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n] ?? ''}</svg>`
const btn = (a, s, attr = '', cls = '') =>
  `<button type="button" class="${cls}" data-key="${a}" ${attr}>${s}</button>`
const act = (a, s, attr = '') => btn(a, s, attr, 'action')
const hideBtn = () => btn('close', ic('X'), 'aria-label="關閉"', 'x')
function onKey(actions, root = document) {
  root.addEventListener('click', (ev) => {
    const b = ev.target.closest?.('button[data-key]')
    if (!b || !root.contains(b) || b.disabled) return
    const [id, ...xs] = b.dataset.key.split(' ')
    if (Object.hasOwn(actions, id)) actions[id](xs.join(' '), b, ev)
  })
}
function saveBlob(blob, name) {
  const u = URL.createObjectURL(blob),
    a = document.createElement('a')
  a.href = u
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(u), 60000)
}
function pop(title, body, cls = '') {
  const dialog = document.createElement('dialog')
  dialog.setAttribute('aria-label', title)
  dialog.className = cls
  dialog.innerHTML = `<div class="sheet"><div class="sheetHead"><h2>${title}</h2>${hideBtn()}</div>${body}</div>`
  document.body.append(dialog)
  const was = document.activeElement
  dialog.addEventListener('close', () => {
    dialog.remove()
    if (was?.isConnected) was.focus({ preventScroll: true })
  })
  onKey({ close: () => dialog.close() }, dialog)
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })
  dialog.showModal()
  return dialog
}
const mainLink = (url, text) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)} ${ic('ArrowUpRight', 15)}</a>`
const face = (n, cl = '') =>
  `<span class="face ${cl}" style="--fx:${((n % 4) * 100) / 3}%;--fy:${Math.floor((n % 12) / 4) * 50}%;${n >= 12 ? 'background-image:var(--extra)' : ''}" role="img" aria-label="${people[n].name}"></span>`
const brand = (n = '', s = '') =>
  `<span class="brand">${logo}<strong>DD365</strong>${n ? `<i>/</i> <b>${n}</b>` : ''}${s ? `<em>${s}</em>` : ''}</span>`
const fm = '-apple-system,BlinkMacSystemFont,"PingFang HK","Noto Sans CJK TC","Microsoft JhengHei",sans-serif'

;
// Four generations, two branches. The number is the portrait, not a seat number.
// The first twelve IDs and the original featured trio remain stable in old links.
const people = [
  ['阿德', '男', 73, 'Tak'],
  ['阿蘭', '女', 72, 'Lan'],
  ['阿芬', '女', 46, 'Fan'],
  ['阿明', '男', 44, 'Ming'],
  ['阿偉', '男', 41, 'Wai'],
  ['阿芳', '女', 38, 'Fong'],
  ['阿康', '男', 36, 'Hong'],
  ['阿靜', '女', 41, 'Ching'],
  ['阿斌', '男', 39, 'Ban'],
  ['小悠', '女', 12, 'Yau'],
  ['阿樂', '男', 10, 'Lok'],
  ['彤彤', '女', 8, 'Tung'],
  ['阿強', '男', 68, 'Keung'],
  ['阿珍', '女', 67, 'Jan'],
  ['阿松', '男', 96, 'Chung'],
  ['阿梅', '女', 93, 'Mui'],
  ['阿達', '男', 45, 'Tat'],
  ['阿晴', '女', 37, 'Sunny'],
  ['阿美', '女', 43, 'May'],
  ['阿欣', '女', 35, 'Yan'],
  ['俊俊', '男', 15, 'Chun'],
  ['小月', '女', 5, 'Yuet'],
  ['軒仔', '男', 7, 'Hin'],
  ['思思', '女', 13, 'Sze'],
].map(([name, sex, age, en], id) => ({ id, name, sex, age, en }))
const kids = [10, 11, 9]
const allKin = people.map((p) => p.id)
const kinYoung = [20, 23, 9, 10, 11, 22, 21]
const kinFamilies = [[14, 15], [0, 1], [12, 13], [2], [18, 3], [8, 5], [19, 6], [4, 7], [16], [17]]
const kinBranches = [2, 3, 5, 6, 4, 16, 17]
const kinPartners = new Map(
  kinFamilies
    .filter((g) => g.length === 2)
    .flatMap(([u, v]) => [
      [u, v],
      [v, u],
    ]),
)
const kinElders = { 0: 14, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 16: 12, 7: 12, 17: 12 }
const kinDefault = [4, 17, 3, 4, 5, 16, 4]
const seating = [0, 1, 2, 3, 9, 8, 11, 10, 5, 7, 4, 6]
const banquets = [
  { name: '團年飯', seats: seating },
  { name: '外家拜年', seats: [12, 13, 16, 22, 7, 4, 20, 10, 21, 17, 23] },
  { name: '四代同堂', seats: [14, 15, 0, 1, 3, 18, 9, 10, 21, 20, 7, 4] },
  { name: '堂表兄妹', seats: [9, 20, 23, 11, 22, 21, 10] },
]
const isKin = (id) => Number.isInteger(id) && id >= 0 && id < people.length
const kinMan = (id) => people[id].sex === '男'
const kinOlder = (a, b) => people[a].age > people[b].age
function validBranches(b) {
  return Array.isArray(b) && b.length === kinYoung.length && b.every((x) => kinBranches.includes(x))
}
function makeFamily(branches = kinDefault) {
  if (!validBranches(branches)) throw new RangeError('請為每位孩子選擇一個家庭。')
  const homes = { ...kinElders, ...Object.fromEntries(kinYoung.map((id, i) => [id, branches[i]])) }
  const parents = allKin.map((id) => {
    const p = homes[id]
    return isKin(p) ? [p, kinPartners.get(p)].filter(isKin) : []
  })
  const children = allKin.map((p) =>
    allKin.filter((c) => parents[c].includes(p)).sort((i, j) => people[j].age - people[i].age),
  )
  // Use a shared-parent edge for siblings, so the displayed route goes
  // directly to a parent's sibling without the grandparent detour.
  const edges = allKin.map((id) => {
    const siblings = allKin.filter((x) => id !== x && parents[x].some((p) => parents[id].includes(p)))
    const partner = kinPartners.get(id)
    return [
      ...parents[id].map((x) => [x, kinMan(x) ? 'f' : 'm']),
      ...siblings.map((x) => [x, kinMan(x) ? (kinOlder(x, id) ? 'B' : 'b') : kinOlder(x, id) ? 'S' : 's']),
      ...children[id].map((x) => [x, kinMan(x) ? 'z' : 'd']),
      ...(isKin(partner) ? [[partner, kinMan(partner) ? 'h' : 'w']] : []),
    ]
  })
  return { branches: [...branches], homes, parents, children, edges }
}
function kinRoute(k, t, tree) {
  if (!isKin(k) || !isKin(t) || k === t) throw new RangeError('請選擇兩位不同的家人。')
  const q = [{ ids: [k], code: '' }],
    seen = new Set([k])
  for (const { ids, code } of q) {
    for (const [to, key] of tree.edges[ids.at(-1)]) {
      if (seen.has(to)) continue
      const route = { ids: [...ids, to], code: code + key }
      if (to === t) return route
      seen.add(to)
      q.push(route)
    }
  }
  throw new RangeError('暫時未能找出這兩位家人的關係。')
}
const kinBase = makeFamily()

;
// Each row represents a relationship *as described*. Vocatives are separate.
// A word can be shared by several rows. e.g. 姑姑, uncle, cousin.
// Keys are steps: f/m parent, B/b brother (older/younger), S/s sister,
// z/d child, h/w spouse. T/P are calculated from both cousin branches.
const kinTerms = {}
function kinWord(key, zh, jp, cmn, py, word, use = 'name', extra = '') {
  kinTerms[key] = { key, zh, jp, cmn, py, word, use, extra }
}
kinWord('f', '阿爸', 'aa3 baa4', '爸爸', 'bàba', 'father', 'call', '爸爸、爹哋')
kinWord('m', '阿媽', 'aa3 maa1', '媽媽', 'māma', 'mother', 'call', '媽媽、媽咪')
kinWord('B', '阿哥', 'aa3 go1', '哥哥', 'gēge', 'brother', 'older', '哥哥')
kinWord('b', '細佬', 'sai3 lou2', '弟弟', 'dìdi', 'brother', 'name', '弟弟')
kinWord('S', '家姐', 'gaa1 ze1', '姐姐', 'jiějie', 'sister', 'older', '姐姐')
kinWord('s', '細妹', 'sai3 mui2', '妹妹', 'mèimei', 'sister', 'name', '妹妹')
kinWord('h', '老公', 'lou5 gung1', '丈夫', 'zhàngfu', 'husband', 'name', '先生')
kinWord('w', '老婆', 'lou5 po4', '妻子', 'qīzi', 'wife', 'name', '太太')
kinWord('z', '仔', 'zai2', '兒子', 'érzi', 'son', 'name', '阿仔')
kinWord('d', '女', 'neoi2', '女兒', 'nǚ’ér', 'daughter', 'name', '阿女')
kinWord('ff', '阿爺', 'aa3 je4', '爺爺', 'yéye', 'grandfather', 'call', '爺爺')
kinWord('fm', '阿嫲', 'aa3 maa4', '奶奶', 'nǎinai', 'grandmother', 'call', '嫲嫲')
kinWord('mf', '阿公', 'aa3 gung1', '外公', 'wàigōng', 'grandfather', 'call', '公公、外公')
kinWord('mm', '阿婆', 'aa3 po4', '外婆', 'wàipó', 'grandmother', 'call', '婆婆、外婆')
kinWord('fB', '阿伯', 'aa3 baak3', '伯伯', 'bóbo', 'uncle', 'call', '伯父、伯伯')
kinWord('fb', '阿叔', 'aa3 suk1', '叔叔', 'shūshu', 'uncle', 'call', '叔叔')
kinWord('mB', '舅父', 'kau5 fu2', '舅舅', 'jiùjiu', 'uncle', 'call', '大舅父、細舅父')
kinWord('fS', '姑媽', 'gu1 maa1', '姑姑', 'gūgu', 'aunt', 'call', '姑母')
kinWord('fs', '姑姐', 'gu1 ze1', '姑姑', 'gūgu', 'aunt', 'call', '細姑')
kinWord('mS', '姨媽', 'ji4 maa1', '姨媽', 'yímā', 'aunt', 'call', '大姨')
kinWord('ms', '阿姨', 'aa3 ji1', '阿姨', 'āyí', 'aunt', 'call', '姨姨')
kinWord('fBw', '伯娘', 'baak3 noeng4', '伯母', 'bómǔ', 'aunt', 'call', '伯母')
kinWord('fbw', '阿嬸', 'aa3 sam2', '嬸嬸', 'shěnshen', 'aunt', 'call', '嬸嬸')
kinWord('mBw', '舅母', 'kau5 mou2', '舅媽', 'jiùmā', 'aunt', 'call', '妗母')
kinWord('fSh', '姑丈', 'gu1 zoeng2', '姑父', 'gūfu', 'uncle', 'call', '姑父')
kinWord('mSh', '姨丈', 'ji4 zoeng2', '姨父', 'yífu', 'uncle', 'call', '姨父')
kinWord('TB', '堂阿哥', 'tong4 aa3 go1', '堂哥', 'tánggē', 'cousin', 'older', '堂哥')
kinWord('Tb', '堂弟', 'tong4 dai2', '堂弟', 'tángdì', 'cousin', 'name', '堂細佬')
kinWord('TS', '堂家姐', 'tong4 gaa1 ze1', '堂姐', 'tángjiě', 'cousin', 'older', '堂姐')
kinWord('Ts', '堂妹', 'tong4 mui2', '堂妹', 'tángmèi', 'cousin', 'name', '堂細妹')
kinWord('PB', '表哥', 'biu2 go1', '表哥', 'biǎogē', 'cousin', 'older', '表阿哥')
kinWord('Pb', '表弟', 'biu2 dai2', '表弟', 'biǎodì', 'cousin', 'name', '表細佬')
kinWord('PS', '表姐', 'biu2 ze2', '表姐', 'biǎojiě', 'cousin', 'older', '表家姐')
kinWord('Ps', '表妹', 'biu2 mui2', '表妹', 'biǎomèi', 'cousin', 'name', '表細妹')
kinWord('Bz', '姪仔', 'zat6 zai2', '姪子', 'zhízi', 'nephew', 'name', '侄仔')
kinWord('Bd', '姪女', 'zat6 neoi2', '姪女', 'zhínǚ', 'niece', 'name', '侄女')
kinWord('Sz', '姨甥仔', 'ji4 sang1 zai2', '外甥', 'wàisheng', 'nephew', 'name', '姨甥、外甥仔')
kinWord('Sd', '姨甥女', 'ji4 sang1 neoi2', '外甥女', 'wàishengnǚ', 'niece', 'name', '外甥女')
kinWord('zz', '孫仔', 'syun1 zai2', '孫子', 'sūnzi', 'grandson')
kinWord('zd', '孫女', 'syun1 neoi2', '孫女', 'sūnnǚ', 'granddaughter')
kinWord('dz', '外孫', 'ngoi6 syun1', '外孫', 'wàisūn', 'grandson', 'name', '外孫仔')
kinWord('dd', '外孫女', 'ngoi6 syun1 neoi2', '外孫女', 'wàisūnnǚ', 'granddaughter')
kinWord('fff', '太爺', 'taai3 je4', '曾祖父', 'zēngzǔfù', 'great-grandfather', 'great', '太公')
kinWord('ffm', '太嫲', 'taai3 maa4', '曾祖母', 'zēngzǔmǔ', 'great-grandmother', 'great', '太婆')
kinWord('zzz', '曾孫', 'zang1 syun1', '曾孫', 'zēngsūn', 'great-grandson')
kinWord('zzd', '曾孫女', 'zang1 syun1 neoi2', '曾孫女', 'zēngsūnnǚ', 'great-granddaughter')
kinWord('hf', '老爺', 'lou5 je4', '公公', 'gōnggong', 'father-in-law', 'custom')
kinWord('hm', '奶奶', 'naai4 naai2', '婆婆', 'pópo', 'mother-in-law', 'custom')
kinWord('wf', '外父', 'ngoi6 fu2', '岳父', 'yuèfù', 'father-in-law', 'custom')
kinWord('wm', '外母', 'ngoi6 mou2', '岳母', 'yuèmǔ', 'mother-in-law', 'custom')
kinWord('zw', '新抱', 'san1 pou5', '兒媳', 'érxí', 'daughter-in-law', 'name', '媳婦')
kinWord('dh', '女婿', 'neoi5 sai3', '女婿', 'nǚxu', 'son-in-law')
kinWord('Bw', '阿嫂', 'aa3 sou2', '嫂子', 'sǎozi', 'sister-in-law', 'older', '大嫂')
kinWord('bw', '弟婦', 'dai6 fu5', '弟媳', 'dìxí', 'sister-in-law')
kinWord('Sh', '姐夫', 'ze2 fu1', '姐夫', 'jiěfu', 'brother-in-law', 'older')
kinWord('sh', '妹夫', 'mui6 fu1', '妹夫', 'mèifu', 'brother-in-law')
kinWord('mff', '太公', 'taai3 gung1', '外曾祖父', 'wàizēngzǔfù', 'great-grandfather', 'great', '阿太')
kinWord('mfm', '太婆', 'taai3 po4', '外曾祖母', 'wàizēngzǔmǔ', 'great-grandmother', 'great', '阿太')
kinWord('hS', '姑奶', 'gu1 naai1', '大姑子', 'dàgūzi', 'sister-in-law', 'custom')
kinWord('wB', '大舅', 'daai6 kau5', '大舅子', 'dàjiùzi', 'brother-in-law', 'custom')
kinWord('wS', '大姨', 'daai6 ji4', '大姨子', 'dàyízi', 'sister-in-law', 'custom')
kinWord('hB', '大伯', 'daai6 baak3', '大伯子', 'dàbǎizi', 'brother-in-law', 'custom')
kinWord('hb', '叔仔', 'suk1 zai2', '小叔子', 'xiǎoshūzi', 'brother-in-law', 'custom')
kinWord('hs', '姑仔', 'gu1 zai2', '小姑子', 'xiǎogūzi', 'sister-in-law', 'custom')
kinWord('wb', '舅仔', 'kau3 zai2', '小舅子', 'xiǎojiùzi', 'brother-in-law', 'custom')
kinWord('ws', '姨仔', 'ji1 zai2', '小姨子', 'xiǎoyízi', 'sister-in-law', 'custom')
kinWord('hBw', '妯娌', 'zuk6 lei5', '妯娌', 'zhóuli', 'sister-in-law', 'mutual')
kinWord('wSh', '襟兄弟', 'kam1 hing1 dai6', '連襟', 'liánjīn', 'brother-in-law', 'mutual')
kinWord('zwf', '親家', 'can3 gaa1', '親家', 'qìngjia', 'son’s father-in-law', 'mutual')
const kinKeys = {
  mb: 'mB',
  mbw: 'mBw',
  fsh: 'fSh',
  msh: 'mSh',
  bz: 'Bz',
  bd: 'Bd',
  sz: 'Sz',
  sd: 'Sd',
  hbw: 'hBw',
  wsh: 'wSh',
  zwm: 'zwf',
  dhf: 'zwf',
  dhm: 'zwf',
}
const kinStepNames = {
  f: ['爸爸', '爸爸', 'father'],
  m: ['媽媽', '媽媽', 'mother'],
  B: ['哥哥', '哥哥', 'older brother'],
  b: ['細佬', '弟弟', 'younger brother'],
  S: ['家姐', '姐姐', 'older sister'],
  s: ['細妹', '妹妹', 'younger sister'],
  z: ['仔', '兒子', 'son'],
  d: ['女', '女兒', 'daughter'],
  h: ['丈夫', '丈夫', 'husband'],
  w: ['太太', '妻子', 'wife'],
}
const kinLangs = { zh: ['廣東話', 'zh-HK'], cmn: ['普通話', 'zh-CN'], en: ['English', 'en-GB'] }
const kinSource = 'https://www.cuhk.edu.hk/lin/cbrc/CantoneseGrammar/multimedia/20.htm'

;
// The family is an undirected network, but every question has a direction.
// Never infer an age from the order on screen or a surname from a portrait.
const kinKeyFor = (code, k, t) => {
  if (/^[fm][BbSs][zd]$/.test(code)) {
    const side = /^f[Bb]/.test(code) ? 'T' : 'P'
    const older = kinOlder(t, k)
    return side + (kinMan(t) ? (older ? 'B' : 'b') : older ? 'S' : 's')
  }
  return kinKeys[code] || code
}
const kinLookup = (code) => kinTerms[kinKeys[code] || code]
function kinEnglish(code, k, t) {
  let steps = [...code].map((s) => kinStepNames[s][2])
  let age = ''
  if (/^[fm][BbSs][zd]$/.test(code)) {
    // Only the two cousins' ages matter here.
    steps[1] = steps[1].split(' ').at(-1)
    age = kinOlder(t, k) ? ' · older than me' : ' · younger than me'
  }
  if (/^m[Bb]w?$/.test(code)) steps[1] = 'brother'
  if (/^[fm][Ss]h$/.test(code)) steps[1] = 'sister'
  if (/^[fm][BbSs][hw]$/.test(code)) return 'the ' + steps.pop() + ' of my ' + steps.join('’s ')
  return 'my ' + steps.join('’s ') + age
}
// For distant in-laws prefer a transparent, spoken description. Split into
// short, attested pieces rather than fabricating a single "correct" salutation.
function kinParts(code) {
  const parts = []
  for (let i = 0; i < code.length; ) {
    let piece
    for (let j = Math.min(i + 3, code.length); j > i; j--) {
      const term = kinLookup(code.slice(i, j))
      if (term && term.use !== 'mutual') {
        piece = term
        i = j
        break
      }
    }
    if (!piece) throw new Error('未能解讀關係')
    parts.push(piece)
  }
  return parts
}
function kinCompound(parts) {
  const link = (k, s) => parts.map((x) => x[k]).join(s)
  return {
    key: 'path',
    zh: link('zh', '嘅'),
    jp: link('jp', ' ge3 '),
    cmn: link('cmn', '的'),
    py: link('py', ' de '),
    word: link('word', '’s '),
    use: 'path',
    extra: '',
  }
}
function kinDescribe(route) {
  const { ids, code } = route,
    k = ids[0],
    t = ids.at(-1)
  const key = kinKeyFor(code, k, t)
  const fixed = kinTerms[key]
  const term = { ...(fixed || kinCompound(kinParts(code))) }
  if (key === 'zwf')
    term.word =
      (code[0] === 'z' ? 'son' : 'daughter') + '’s ' + (code.endsWith('f') ? 'father' : 'mother') + '-in-law'
  if (/^[hw][BbSs][zd]$/.test(code)) term.word = kinMan(t) ? 'nephew' : 'niece'
  if (/^zd[zd]$/.test(code)) term.word = kinMan(t) ? 'great-grandson' : 'great-granddaughter'
  if (/^[hw]([Bb]w|[Ss]h)$/.test(code)) term.word = kinMan(t) ? 'brother-in-law' : 'sister-in-law'
  return {
    ...term,
    k,
    t,
    code,
    ids,
    en: kinEnglish(code, k, t),
    trail: [...code].map((x) => kinStepNames[x][0]),
    mandarinTrail: [...code].map((x) => kinStepNames[x][1]),
  }
}
function kinGreeting(r) {
  const p = people[r.t],
    grand = {
      father: 'Dad',
      mother: 'Mum',
      grandfather: 'Grandpa',
      grandmother: 'Grandma',
      uncle: 'Uncle ' + p.en,
      aunt: 'Auntie ' + p.en,
      'great-grandfather': 'Great-Grandpa',
      'great-grandmother': 'Great-Grandma',
    }
  const familiar = r.use === 'call' || r.use === 'older' || r.use === 'great'
  const uncertain = ['custom', 'mutual', 'path'].includes(r.use)
  const en = grand[r.word] || p.en
  const voc = r.use === 'great' ? { fff: '太爺爺', ffm: '太奶奶' }[r.code] : r.cmn
  return {
    zh: uncertain ? '新年快樂！' : (familiar ? r.zh : p.name) + '，新年快樂！',
    cmn: uncertain || !voc ? '新年好！' : (familiar ? voc : p.name) + '，新年好！',
    en: uncertain ? 'Happy New Year!' : 'Hi, ' + en + '!',
    intro: (kinMan(r.t) ? 'He' : 'She') + '’s my ' + r.word + '.',
  }
}
function kinReason(r) {
  const { code, key, zh, t, word } = r
  const clue = r.trail.join('的')
  if (word === 'cousin')
    return (
      (key[0] === 'T'
        ? '爸爸的兄弟的子女是「堂親」。'
        : code[0] === 'f'
          ? '爸爸的姊妹的子女是「表親」。'
          : '媽媽的兄弟姊妹的子女是「表親」。') +
      people[t].name +
      (kinOlder(t, r.k) ? '比我年長' : '比我年幼') +
      '，所以我稱呼對方為' +
      zh +
      '。'
    )
  if (code === 'fB' || code === 'fb') return '爸爸的哥哥稱為「阿伯」，弟弟稱為「阿叔」。請比較他和爸爸的年齡。'
  if (key === 'mB') return '媽媽的兄弟都可以稱為「舅父」。有些家庭會用「大舅父」和「細舅父」來區分長幼。'
  if (code === 'fS' || code === 'fs') return '爸爸的姐姐稱為「姑媽」，妹妹稱為「姑姐」。普通話可以統稱為「姑姑」。'
  if (code === 'mS' || code === 'ms') return '媽媽的姐姐通常稱為「姨媽」，妹妹通常稱為「阿姨」。在普通話中，有人會統稱她們為「阿姨」。'
  if (code === 'fm' || code === 'hm')
    return '普通話的「奶奶」指爸爸的媽媽。在香港，廣東話的「奶奶」也常指丈夫的媽媽。'
  if (/^[fm][fm]$/.test(code)) return '中文會區分父系和母系。英文的 ' + word + ' 則適用於兩者。'
  if (/^[BbSs][zd]$/.test(code))
    return '兄弟的子女稱為「姪仔」或「姪女」。香港人也常稱姊妹的子女為「姨甥仔」或「姨甥女」。見面時可以直呼其名。'
  if (/^[zd][zd]$/.test(code)) return '兒子的子女稱為「孫仔」或「孫女」。女兒的子女稱為「外孫」或「外孫女」。'
  if (/^[fm][BbSs][hw]$/.test(code))
    return '先找出' + kinLookup(code.slice(0, 2)).zh + '。這位親人的' + r.trail[2] + '就是' + zh + '。'
  if (key === 'zwf') return '子女結婚後，雙方父母互稱「親家」。用英文介紹時，可以先說明子女和對方的關係。'
  if (key === 'hBw') return '兩兄弟的妻子是「妯娌」。這個詞用來說明關係。見面時，可以先問對方喜歡甚麼稱呼。'
  if (key === 'wSh') return '兩姊妹的丈夫是「襟兄弟」。這個詞用來說明關係。見面時，可以先問對方喜歡甚麼稱呼。'
  if (r.use === 'path') return '兩人分屬家族樹的不同分支。可以逐步介紹親屬關係，見面時先問對方慣用的稱呼。'
  if (r.use === 'custom') return '這個稱謂用來介紹' + clue + '。見面前，可以先向家人或對方了解慣用的稱呼。'
  if (r.use === 'great') return '從自己開始，向上數三代。各家的稱呼或有不同，普通話的「' + r.cmn + '」可用來介紹關係。'
  if (r.use === 'name') return '介紹關係時可以說「' + zh + '」。見面時，也可以用對方的名字或小名打招呼。'
  if (code.length === 1) return '從我的角度來看，' + people[t].name + '是我的' + zh + '。'
  return clue + '，這個家庭稱為「' + zh + '」。'
}

// Near misses are picked from the same lesson. Never mark e.g. another
// 姑姑, or an alternative family nickname, as wrong.
const kinBands = [
  'fB fb mB',
  'fS fs mBw mS ms',
  'fs fS mBw ms mS',
  'ms fS mBw fs',
  'mS fS mBw fs',
  'fBw fbw mBw',
  'fSh mSh mB',
  'ff mf f',
  'fm mm m',
  'f fB mB',
  'm fS mS',
  'B b TB PB',
  'b B Tb Pb',
  'S s TS PS',
  's S Ts Ps',
  'PB TB Pb Tb B',
  'PS TS Ps Ts S',
  'Pb Tb PB TB b',
  'Ps Ts PS TS s',
  'TB PB Tb Pb B',
  'TS PS Ts Ps S',
  'Tb Pb TB PB b',
  'Ts Ps TS PS s',
  'Bz Sz z',
  'Bd Sd d',
  'zz dz z',
  'zd dd d',
  'hf wf ff',
  'hm wm fm',
  'h dh Sh',
  'w zw Bw',
  'Bw bw mBw',
  'Sh sh mSh',
  'hB hb wB wb',
  'hS hs wS ws',
  'fff ff mf',
  'ffm fm mm',
  'mff mf ff',
  'mfm mm fm',
  'zzz zz dz',
  'zzd zd dd',
  'hBw bw zw',
  'wSh sh dh',
  'zwf hBw wSh',
].map((s) => s.split(' '))
function kinWrongKeys(r, lang = 'zh') {
  const band = kinBands.find((x) => x[0] === r.key) || kinBands.find((x) => x.includes(r.key)) || []
  return [...band, ...Object.keys(kinTerms)].filter(
    (k) =>
      k !== r.key &&
      (lang !== 'cmn' || kinTerms[k].cmn !== r.cmn) &&
      !((r.code === 'mS' && k === 'ms') || (r.code === 'ms' && k === 'mS')),
  )
}
function kinIncorrect(r, lang) {
  if (r.use === 'path') {
    // Change one step at a time. Shortened English kin nouns can overlap
    // (both alternatives may be "my aunt's father"), so retain all steps.
    const alternatives = { B: 'bS', b: 'Bs', S: 'sB', s: 'Sb', f: 'm', m: 'f', z: 'd', d: 'z', h: 'w', w: 'h' }
    const wrong = []
    for (let i = r.code.length - 1; i >= 0; i--) {
      const step = r.code[i]
      if ('hw'.includes(step)) continue
      for (const alt of alternatives[step]) {
        const code = r.code.slice(0, i) + alt + r.code.slice(i + 1)
        // Do not create an impossible same-person pair of steps in this tree.
        if (/(f[hw]|m[hw]|[Ss]w|[Bb]h|zh|dw)/.test(code)) continue
        const item = kinCompound(kinParts(code))
        item.en = kinEnglish(code, r.k, r.t)
        wrong.push(item)
      }
    }
    // A three-hop affinal link may permit only one gender-consistent
    // single-step change. Use a different, still meaningful route then.
    for (const code of ['zdh', 'zzw', 'dhf', 'zwm', 'hf', 'wm']) {
      if (code === r.code) continue
      wrong.push({ ...kinCompound(kinParts(code)), en: kinEnglish(code, r.k, r.t) })
    }
    return wrong
  }
  return kinWrongKeys(r, lang).map((k) => {
    const item = kinTerms[k]
    let en
    if (/^[TP]/.test(k)) {
      const side =
        k[0] === 'T'
          ? 'father’s brother'
          : r.code.startsWith('m')
            ? 'mother’s ' + (r.code[1]?.toLowerCase() === 's' ? 'sister' : 'brother')
            : 'father’s sister'
      en =
        'my ' +
        side +
        '’s ' +
        (/[Bb]$/.test(k) ? 'son' : 'daughter') +
        ' · ' +
        (/[BS]$/.test(k) ? 'older' : 'younger') +
        ' than me'
    } else en = kinEnglish(k, r.k, r.t)
    return { ...item, en }
  })
}
function kinOptions(r, lang, seed = 0) {
  const correct = r[lang],
    items = [correct]
  const wrongs = kinIncorrect(r, lang)
  for (const wrong of wrongs) {
    if (!items.includes(wrong[lang])) items.push(wrong[lang])
    if (items.length === 3) break
  }
  // A local permutation, stable when re-opening the same challenge.
  const i = (r.k * 13 + r.t * 11 + seed) % 3
  const result = items.slice(1)
  if ((r.k + r.t + seed) % 2) result.reverse()
  result.splice(i, 0, correct)
  return result
}
function relation(k, t, tree = kinBase) {
  const r = kinDescribe(kinRoute(k, t, tree))
  r.greeting = kinGreeting(r)
  r.reason = kinReason(r)
  r.choices = kinOptions(r, 'zh')
  return r
}
function kinDeck(ns = allKin) {
  return ns.flatMap((k) => ns.filter((t) => t !== k).map((t) => [k, t]))
}

;
// A challenge is reproducible without storing a name, answer or score.
// Only validated person IDs and closed settings can travel with a question.
function kinConfig(text = '') {
  const fresh = {
    k: 10,
    t: 3,
    language: 'zh',
    view: 'meal',
    oral: false,
    seats: [...seating],
    branches: [...kinDefault],
    seed: 0,
  }
  const a = /^#?(\d{1,2})-(\d{1,2})-(zh|cmn|en)(?:~([A-X]{2,12})\.([A-X]{7})\.([mt])([01])([0-5])([01]?))?$/.exec(
    text,
  )
  if (!a || !isKin(+a[1]) || !isKin(+a[2]) || +a[1] === +a[2]) return fresh
  const k = +a[1],
    t = +a[2],
    language = a[3]
  if (!a[4]) {
    return { ...fresh, k, t, language, seats: kinSeatPair(seating, k, t) }
  }
  const nums = (s) => Array.from(s, (x) => x.charCodeAt(0) - 65)
  const seats = nums(a[4]),
    branches = nums(a[5])
  if (
    new Set(seats).size !== seats.length ||
    !seats.includes(k) ||
    !seats.includes(t) ||
    !validBranches(branches)
  )
    return fresh
  return {
    k,
    t,
    language,
    seats,
    branches,
    view: a[6] === 't' ? 'tree' : 'meal',
    oral: a[7] === '1',
    seed: +a[8],
    ...(a[9] ? { clue: a[9] === '1' } : {}),
  }
}
function kinCode({ k, t, language, seats, branches, view, oral, seed, clue }) {
  const letters = (items) => items.map((x) => String.fromCharCode(x + 65)).join('')
  const head = [k, t, language].join('-')
  if (
    clue === undefined &&
    !oral &&
    view === 'meal' &&
    seed === 0 &&
    letters(seats) === letters(seating) &&
    letters(branches) === letters(kinDefault)
  )
    return head
  return (
    head +
    '~' +
    letters(seats) +
    '.' +
    letters(branches) +
    '.' +
    (view === 'tree' ? 't' : 'm') +
    Number(oral) +
    seed +
    (clue === undefined ? '' : Number(clue))
  )
}
function kinSeatPair(ns, k, t, oldK, oldT) {
  const seats = [...ns]
  for (const [id, role] of [
    [k, oldK],
    [t, oldT],
  ]) {
    if (seats.includes(id)) continue
    if (seats.length < 12) seats.push(id)
    else {
      const p =
        seats.includes(role) && role !== k && role !== t
          ? seats.indexOf(role)
          : seats.findLastIndex((n) => n !== k && n !== t)
      seats[p] = id
    }
  }
  return seats
}
async function downloadLesson(game) {
  const token = kinCode(game)
  if(!/^[A-Za-z0-9~.-]{1,90}$/.test(token))return downloadFailed()
  let source
  try { source = await offlineSource() } catch { return downloadFailed() }
  const shell = '<div id="root"></div>'
  const html = source.replace(shell,'<div id="root" data-lesson="'+token+'"></div>')
  saveBlob(
    new Blob([html], { type: 'text/html;charset=utf-8' }),
    '029-' + people[game.k].name + '問' + people[game.t].name + '-同桌挑戰.html',
  )
}
function kinShuffle(a) {
  const copy = [...a]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  if (copy.length > 1 && copy.every((x, i) => a[i] === x)) copy.push(copy.shift())
  return copy
}
function kinNext(game, family, recent, level) {
  const { k, t, seats } = game
  const deck = kinDeck(seats)
  const pairs = deck.filter(([a, b]) => a !== k || b !== t)
  // Adults may play too. In "everyday" mode prefer familiar terms,
  // in "challenge" mode include in-laws and multi-hop descriptions.
  const pool = pairs.filter(([a, b]) => {
    const d = kinDescribe(kinRoute(a, b, family))
    if (level === 'long') return d.use === 'path' || d.code.length >= 3
    return ['call', 'older', 'name', 'great'].includes(d.use) && !['h', 'w'].includes(d.code)
  })
  const playable = pool.length ? pool : pairs
  const fresh = playable.filter(([a, b]) => !recent.has(a + '-' + b))
  if (!fresh.length) recent.clear()
  return kinShuffle(fresh.length ? fresh : playable)[0]
}
// A local voice is strictly optional. Never submit a custom term or any text
// typed by a child to a network speech service or a generic language fallback.
function kinVoice(lang) {
  const candidates = window.speechSynthesis?.getVoices?.().filter((v) => v.localService === true) || []
  const tag = (v) => String(v.lang).replaceAll('_', '-').toLowerCase()
  const choices = {
    zh: [/^yue(?:-|$)/, /^zh-(?:hant-)?hk(?:-|$)/],
    cmn: [/^zh-(?:hans-)?cn(?:-|$)/, /^cmn-(?:hans-)?cn(?:-|$)/, /^cmn$/],
    en: [/^en-gb(?:-|$)/, /^en-(?:us|au|hk)(?:-|$)/, /^en(?:-|$)/],
  }
  for (const re of choices[lang]) {
    const v = candidates.find((voice) => re.test(tag(voice)))
    if (v) return v
  }
}
let kinSpeech
function stopKin() {
  if (kinSpeech) {
    kinSpeech = null
    window.speechSynthesis?.cancel()
  }
  for (const b of $$('.say.speaking')) b.classList.remove('speaking')
}
function sayKin(lang, text, note, button) {
  stopKin()
  const warn = () => {
    note.hidden = false
    note.textContent =
      '這部裝置暫未提供' + kinLangs[lang][0] + '離線語音。你可以先參考畫面上的文字練習，或安裝離線語音後再試。'
  }
  try {
    const voice = kinVoice(lang)
    if (!voice || !window.SpeechSynthesisUtterance) return warn()
    const u = new SpeechSynthesisUtterance(text)
    u.voice = voice
    u.lang = voice.lang
    u.rate = lang === 'en' ? 0.87 : 0.8
    kinSpeech = u
    note.hidden = false
    note.textContent = '裝置合成語音 · ' + kinLangs[lang][0] + '　' + text
    button.classList.add('speaking')
    u.onend = () => {
      if (kinSpeech === u) {
        kinSpeech = null
        note.hidden = true
      }
      button.classList.remove('speaking')
    }
    u.onerror = () => {
      if (kinSpeech === u) {
        kinSpeech = null
        warn()
      }
      button.classList.remove('speaking')
    }
    window.speechSynthesis.speak(u)
  } catch {
    warn()
  }
}
window.addEventListener('pagehide', stopKin)

;
const fish = `<svg viewBox="0 0 340 285" class="dish" aria-hidden="true">
<defs><pattern id="blue" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#43749c"/></pattern><filter id="shade" x="-50%" y="-50%" height="200%" width="200%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#5e170a" flood-opacity=".48"/></filter></defs>
<g filter="url(#shade)" transform="rotate(-16 170 154)">
<ellipse cx="170" cy="151" rx="134" ry="73" fill="#faf1d6" stroke="#edb760" stroke-width="3"/>
<ellipse cx="170" cy="151" rx="125" ry="65" fill="url(#blue)" stroke="#286980" stroke-width="6" stroke-dasharray="3 6"/>
<ellipse cx="170" cy="151" rx="108" ry="53" stroke="#416e9a" stroke-width="2" fill="#ffeecc"/>
<ellipse cx="170" cy="151" rx="100" ry="43" fill="#963b19"/>
<g fill="#e46827" stroke="#993e13" stroke-width="3" stroke-linejoin="round"><path d="M222 151Q250 125 281 130L268 151 281 173Q258 178 222 151Z"/><path d="M123 119 Q150 78 196 116Z M121 182Q164 210 195 177Z"/></g>
<path d="M65 151C93 88 194 98 241 151C188 205 95 198 65 151Z" fill="#ffb536" stroke="#94320e" stroke-width="4"/>
<path d="M69 151Q101 176 125 155Q191 132 236 151C188 201 95 198 69 151Z" fill="#ed8628"/>
<path d="M121 117Q145 151 121 186" fill="none" stroke="#9d3715" stroke-width="4"/><g fill="none" stroke="#ffde78" stroke-width="5" stroke-linecap="round"><path d="M150 129Q166 142 153 150M155 159Q165 169 154 178M180 138Q191 149 179 160M202 144Q208 151 201 157"/></g>
<circle cx="100" cy="144" r="11" fill="#fff8e0"/><circle cx="99" cy="145" r="6.8" fill="#44201a"/><circle cx="101" cy="142" r="2.5" fill="white"/>
<g stroke="#1c7251" stroke-linecap="round" stroke-width="6"><path d="M134 125l63 60M151 102l39 34M128 170l70-41"/><path d="M165 169l59-35" stroke="#7c9b37"/></g>
</g>
<g filter="url(#shade)" transform="translate(92 53)"><circle r="35" fill="#f9e6c3"/><circle r="31" fill="none" stroke="#417597" stroke-width="2"/><circle r="24" fill="#ebd2ac"/><ellipse rx="19" ry="17" fill="#ac531f"/><ellipse cy="2" rx="15" ry="12" fill="#d47c28"/><path d="M-13 0 Q-8 -11 0 -11" fill="none" stroke="#ffdb8c" stroke-width="2.5" stroke-linecap="round"/></g>
<g filter="url(#shade)" transform="translate(246 222)"><circle r="37" fill="#f7e1af" stroke="#50938b" stroke-width="4"/><g fill="#ff9320" stroke="#da5412" stroke-width="2"><circle cx="-12" cy="5" r="16"/><circle cx="11" cy="10" r="16"/><circle cy="-11" r="17"/></g><path fill="#298161" d="M0 -15 Q5 -37 22 -24 Q11 -12 0 -15 M11 9 Q24 -12 28 -2 Q23 8 11 9 M-10 3Q-33 -13 -26 -17Q-12 -8 -10 3"/></g>
<g fill="#f6be58"><path d="M50 207l4 10 10 3-10 4-4 11-4-11-11-4 11-3z M272 52l4 9 9 3-9 3-4 10-3-10-10-3 10-3z"/></g>
</svg>`

function person(n, style = '') {
  const p = people[n]
  return `<span class="who ${style}">${face(n)}<span><b>${p.name}</b><small>${p.age} 歲</small></span></span>`
}
const kinRole = (n, k, t) => (n === k ? 'me' : n === t ? 'them' : '')
function sceneTable(seats, k, t, edit = false, selected = -1, paper = false) {
  return `<div class="banquet ${edit ? 'editMeal' : ''}" role="group" aria-label="${edit ? '排座位' : '選兩人出題'}" data-count="${seats.length}">
 <div class="lazySusan">${fish}</div>
 ${seats
   .map((n, i) => {
     const theta = ((i - 0.5) * 2 * Math.PI) / seats.length
     const role = edit ? '' : kinRole(n, k, t),
       p = people[n]
     const label = edit ? '' : role === 'me' ? '說話的人，' : role === 'them' ? '對方，' : ''
     const badge = paper || edit || !role ? i + 1 : role === 'me' ? '我' : '？'
     return btn(
       (edit ? 'chair ' : 'person ') + n,
       face(n) + '<b>' + p.name + '</b><i aria-hidden="true">' + badge + '</i>',
       `aria-label="${label}第 ${i + 1} 位，${p.name}，${p.age} 歲" aria-pressed="${edit ? selected === n : !!role}" data-seat="${n}" style="--sx:${50 + 39.85 * Math.sin(theta)}%;--sy:${50 - 39.85 * Math.cos(theta)}%"`,
       'seat ' + role + (selected === n ? ' chosen' : ''),
     )
   })
   .join('')}
 </div>`
}
// Horizontal positions are recomputed per household each time a child moves.
// Each couple has its own junction; branches never go through other portraits.
function kinTreeLayout(tree) {
  const nodes = {},
    unions = [],
    stems = []
  const place = (id, x, row) => (nodes[id] = { x, y: [55, 218, 381, 544][row] })
  function group(ids, cx, row, kids) {
    const n = ids.length
    ids.forEach((id, i) => place(id, cx + (i - (n - 1) / 2) * 84, row))
    if (n === 2) unions.push({ a: ids[0], b: ids[1], x: cx, y: nodes[ids[0]].y })
    if (kids.length) stems.push({ parents: ids, x: cx, y: nodes[ids[0]].y + (n === 1 ? 43 : 0), kids })
  }
  let x = 10
  for (const p of kinBranches) {
    const parents = kinFamilies.find((g) => g.includes(p)),
      children = tree.children[p]
    const w = Math.max(parents.length, children.length) * 84
    group(parents, x + w / 2, 2, children)
    children.forEach((id, j) => place(id, x + w / 2 + (j - (children.length - 1) / 2) * 82, 3))
    x += w + 13
  }
  const mid = (a, b) => (nodes[a].x + nodes[b].x) / 2
  const root1 = mid(2, 4),
    root2 = mid(7, 17)
  group([0, 1], root1, 1, tree.children[0])
  group([12, 13], root2, 1, tree.children[12])
  group([14, 15], nodes[0].x, 0, [0])
  return { w: x - 3, h: 642, nodes, unions, stems }
}
function kinDiagram(tree, k, t, route = [], big = false) {
  const { w, h, nodes, unions, stems } = kinTreeLayout(tree)
  const direct = (a, b) =>
    route.some((x, i) => x === a && Math.abs(route.indexOf(b) - i) === 1 && route.includes(b))
  const path = (d, hi = false, more = '') => `<path d="${d}" class="${hi ? 'on ' : ''}${more}" />`
  let base = '',
    lit = ''
  for (const { x, y, parents, kids } of stems) {
    const bus = nodes[kids[0]].y - 54
    const xs = [x, ...kids.map((c) => nodes[c].x)]
    base += path(`M${x} ${y}V${bus}M${Math.min(...xs)} ${bus}H${Math.max(...xs)}`)
    for (const c of kids) {
      const child = nodes[c]
      const stem = `M${child.x} ${child.y}V${bus}`
      base += path(stem)
      const parent = parents.find((p) => direct(p, c))
      if (parent !== undefined) lit += path(stem + `H${x}V${y}H${nodes[parent].x}`, true)
      for (const sib of kids) {
        if (sib <= c || !direct(sib, c)) continue
        lit += path(stem + `H${nodes[sib].x}V${nodes[sib].y}`, true)
      }
    }
  }
  let hearts = ''
  for (const { a, b, x, y } of unions) {
    const d = `M${nodes[a].x} ${y}H${nodes[b].x}`
    base += path(d, false, 'couple')
    if (direct(a, b)) lit += path(d, true)
    hearts += `<g transform="translate(${x} ${y})"><circle r="10"/><path class="heart" d="M0 6 C-13 -3 -4 -9 0 -4 C4 -9 13 -3 0 6Z"/></g>`
  }
  const chairs = Object.entries(nodes)
    .sort(([, a], [, b]) => a.y - b.y || a.x - b.x)
    .map(([id, { x, y }]) => {
      const n = Number(id),
        p = people[n],
        role = kinRole(n, k, t),
        spot = game.seats.indexOf(n)
      return btn(
        (big ? 'bigperson ' : 'person ') + n,
        face(n) +
          `<b>${p.name}</b><small>${p.age} 歲</small>${role ? '<i>' + (role === 'me' ? '我' : '？') + '</i>' : ''}`,
        `style="--tx:${(x / w) * 100}%;--ty:${(y / h) * 100}%" data-node="${id}" title="${p.name} · ${p.sex} · ${p.age} 歲" aria-pressed="${!!role}" aria-label="${p.name}，${p.sex}，${p.age} 歲，${spot < 0 ? '未入座' : '第 ' + (spot + 1) + ' 位'}"`,
        'kinNode ' + role + (route.includes(n) ? ' onpath' : ''),
      )
    })
    .join('')
  return `<div class="treeScroll" tabindex="0" role="region" aria-label="家族樹，向左或向右移動可查看四代家人">
 <div class="kinTree" style="--tw:${w}px;--cell:${(100 * 78) / w}%;--u:${100 / w}cqw;--horizontal:${w}/${h};--vertical:${h}/${w};--sv:${(w / h) * 100}%;--sh:${(h / w) * 100}%">
 <svg class="kinLines" aria-hidden="true" viewBox="0 0 ${w} ${h}">${base + lit + hearts}</svg>${chairs}</div></div>`
}
function treeTools(big = false) {
  return `<div class="treeTools"><span><i>♥</i> 夫妻　<span class="fork"></span> 子女<span class="swipeTag"> · 左右滑動</span></span>
 <div>${btn('fit', ic('Shrink', 17) + '全圖', 'aria-label="查看全圖"')}${btn('zoom', ic('ZoomIn', 17) + '放大', 'aria-label="放大後可左右移動"')}${!big ? btn('expand', ic('Maximize2', 18), 'aria-label="打開大圖" title="打開大圖"') : ''}</div></div>`
}
function positionTree(el, focus, remember) {
  if (!el) return
  const marker = el.querySelector('[data-node="' + focus + '"]')
  if (remember?.zoom) el.dataset.zoom = remember.zoom
  if (Number.isFinite(remember?.left)) {
    el.scrollLeft = remember.left
    el.scrollTop = remember.top || 0
  } else if (marker) {
    const target = el.querySelector('.them')
    const center =
      target && Math.abs(target.offsetLeft - marker.offsetLeft) < el.clientWidth - 58
        ? (marker.offsetLeft + target.offsetLeft) / 2
        : marker.offsetLeft
    el.scrollLeft = Math.max(0, center - el.clientWidth / 2)
  }
  // Native single-finger pan on iOS. Mouse users may drag blank paper.
  let point
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button')) return
    point = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop }
    el.setPointerCapture(e.pointerId)
  })
  el.addEventListener('pointermove', (e) => {
    if (!point) return
    el.scrollLeft = point.left - (e.clientX - point.x)
    el.scrollTop = point.top - (e.clientY - point.y)
  })
  for (const e of ['pointerup', 'pointercancel', 'lostpointercapture'])
    el.addEventListener(e, () => (point = null))
}
function zoomTree(button, zoom) {
  const el = button.closest('.treePanel').querySelector('.treeScroll')
  const focus = el.querySelector('.me') || el.querySelector('.them')
  el.dataset.zoom = zoom
  if (zoom === 'fit') {
    el.scrollLeft = 0
    el.scrollTop = 0
  }
  if (focus && zoom === 'large') {
    el.scrollLeft = focus.offsetLeft - el.clientWidth / 2
    el.scrollTop = focus.offsetTop - el.clientHeight / 2
  }
}

// Seat edits use a draft, so closing the sheet is a genuine cancel.
function arrangeSeats() {
  let seats = [...game.seats],
    selected = -1
  const history = []
  const d = pop('安排座位', '<div class="seatPlanner"></div>', 'seatingBox')
  const host = $('.seatPlanner', d)
  const apply = (next, note) => {
    if (next.join() !== seats.join()) history.push(seats)
    seats = next
    selected = -1
    draw(note)
  }
  const swap = (a, b) => {
    if (a === b || (!seats.includes(a) && !seats.includes(b))) return
    const msg =
      seats.includes(a) && seats.includes(b)
        ? people[a].name +  '和' + people[b].name + '已交換座位。'
        : people[seats.includes(a) ? b : a].name + ' 已入座。'
    apply(
      seats.map((n) => (n === a ? b : n === b ? a : n)),
      msg,
    )
  }
  function draw(note = '') {
    const scroll = d.scrollTop
    const has = selected !== -1,
      inside = seats.includes(selected)
    host.innerHTML = `<div class="planPresets">${banquets.map((a, i) => btn('preset ' + i, a.name, 'aria-pressed="' + (seats.join() === a.seats.join()) + '"')).join('')}</div>
  <div class="planGrid"><div class="planMeal">${sceneTable(seats, -1, -1, true, selected)}
  <div class="planMoves">${btn('randomize', ic('Shuffle', 17) + '隨機排座')}${btn('undo', ic('Undo2', 17) + '復原', history.length ? '' : 'disabled')}${btn('remove', ic('Minus', 16) + '離席', inside && seats.length > 2 ? '' : 'disabled')}</div></div>
  <div class="planGuests"><div class="frow"><b>未入座</b><small>已坐 ${seats.length} / 12 位</small></div>
  <div class="planStatus" role="status">${has ? (inside ? '已選' + people[selected].name + '。再選一人換位，或按「離席」。' : '請問' + people[selected].name + '坐哪裏？請選一位在座的家人讓座。') : note || '拖動頭像或依次選兩人換位。' + (seats.length < 12 ? '選下方的家人入座。' : '滿座時也可換人。')}</div>
  <div class="spare">${allKin
    .filter((n) => !seats.includes(n))
    .map((n) => btn('spare ' + n, face(n) + people[n].name, `data-guest="${n}" aria-pressed="${n === selected}"`))
    .join('')}</div>
  </div></div>`
    if (!$('.planEnd', d))
      host.insertAdjacentHTML(
        'afterend',
        `<div class="planEnd">${btn('close', '取消')}${act('arranged', ic('Check', 17) + '完成並出題')}</div>`,
      )
    d.scrollTop = scroll
  }
  function choose(n) {
    if (selected === n) {
      selected = -1
      return draw()
    }
    if (selected !== -1 && (seats.includes(selected) || seats.includes(n))) return swap(selected, n)
    if (!seats.includes(n) && seats.length < 12) return apply([...seats, n], people[n].name + ' 已入座。')
    selected = n
    draw()
  }
  onKey(
    {
      chair: (v) => choose(+v),
      spare: (v) => choose(+v),
      preset: (i) => apply([...banquets[i].seats], '完成「' + banquets[i].name + '」。仍可換位。'),
      undo: () => {
        if (history.length) {
          seats = history.pop()
          selected = -1
          draw('已復原上一步。')
        }
      },
      remove: () => {
        if (seats.length > 2 && seats.includes(selected))
          apply(
            seats.filter((n) => n !== selected),
            '現有空位。請選一位家人入座。',
          )
      },
      randomize: () => apply(kinShuffle(seats), '座位已隨機調換。親屬關係不變。'),
      arranged: () => {
        game.seats = seats
        const k = seats.includes(game.k) ? game.k : seats.find((i) => i !== game.t)
        const t = seats.includes(game.t) ? game.t : seats.find((i) => i !== k)
        game.view = 'meal'
        d.close()
        move(k, t, { fresh: true })
      },
    },
    d,
  )
  let drag,
    blockClick = 0
  host.addEventListener(
    'click',
    (e) => {
      if (e.detail && performance.now() < blockClick) {
        e.stopImmediatePropagation()
        e.preventDefault()
      }
    },
    true,
  )
  const clean = () => {
    drag?.ghost?.remove()
    drag?.origin.classList.remove('lifting')
    $('.dropOn', host)?.classList.remove('dropOn')
    drag = null
  }
  host.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('[data-seat],[data-guest]')
    if (!b || e.button !== 0 || !e.isPrimary || (e.pointerType !== 'mouse' && b.hasAttribute('data-guest')))
      return
    drag = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      n: Number(b.dataset.seat ?? b.dataset.guest),
      origin: b,
    }
    b.setPointerCapture(e.pointerId)
  })
  host.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 7) return
      const el = document.createElement('div')
      el.className = 'flying'
      el.innerHTML = face(drag.n) + '<b>' + people[drag.n].name + '</b>'
      d.append(el)
      drag.ghost = el
      drag.origin.classList.add('lifting')
    }
    e.preventDefault()
    drag.ghost.style.left = e.clientX + 'px'
    drag.ghost.style.top = e.clientY + 'px'
    const dest = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-seat],[data-guest]')
    $('.dropOn', host)?.classList.remove('dropOn')
    if (dest && dest !== drag.origin) dest.classList.add('dropOn')
  })
  host.addEventListener('pointerup', (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const { ghost, n } = drag
    const dest = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-seat],[data-guest]')
    clean()
    if (!ghost) return
    blockClick = performance.now() + 260
    if (dest) swap(n, Number(dest.dataset.seat ?? dest.dataset.guest))
  })
  host.addEventListener('pointercancel', clean)
  host.addEventListener('lostpointercapture', clean)
  d.addEventListener('close', clean)
  draw()
}
function branchLabel(p) {
  return [p, kinPartners.get(p)]
    .filter(isKin)
    .map((n) => people[n].name)
    .join('、')
}
function adjustTree() {
  let draft = [...game.branches],
    child = kinYoung.includes(game.t) ? game.t : 9
  const d = pop('編輯家族樹', '<div class="remix"></div>', 'remixBox')
  const host = $('.remix', d)
  function draw() {
    const ref = child === 10 ? 9 : 10
    const before = relation(ref, child, family),
      after = relation(ref, child, makeFamily(draft))
    host.innerHTML = `<div class="miniStep">1　你想調整哪一位孩子的家庭分支？</div>
  <div class="kidsPicker">${kinYoung.map((n) => btn('kid ' + n, face(n) + people[n].name, `aria-pressed="${child === n}"`)).join('')}</div>
  <div class="miniStep">2　${people[child].name}是誰的孩子？</div>
  <div class="homePicker">${kinBranches
    .map((n) =>
      btn(
        'branch ' + n,
        `<span>${[n, kinPartners.get(n)]
          .filter(isKin)
          .map((x) => face(x))
          .join('')}</span>${branchLabel(n)}`,
        `aria-pressed="${draft[kinYoung.indexOf(child)] === n}"`,
      ),
    )
    .join('')}</div>
  <div class="changeNote" aria-live="polite">${person(ref)}${ic('ArrowRight', 18)}${person(child)}<b>${before.zh === after.zh ? before.zh : before.zh + ' → ' + after.zh}</b></div>
  <p class="note">你可以為每位孩子選擇家長。圖中只顯示一方的家族分支。套用後，系統會按原來的兩人重新出題，並清除舊關係的別稱。</p>`
  }
  host.insertAdjacentHTML(
    'afterend',
    `<div class="planEnd">${btn('restoreTree', ic('RotateCcw', 16) + '還原四代')}${act('applyTree', '套用並作答' + ic('Check', 17))}</div>`,
  )
  onKey(
    {
      kid: (v) => {
        child = +v
        draw()
      },
      branch: (v) => {
        draft[kinYoung.indexOf(child)] = +v
        draw()
      },
      restoreTree: () => {
        draft = [...kinDefault]
        draw()
      },
      applyTree: () => {
        const changed = draft.join() !== game.branches.join()
        if (changed) aliases.clear()
        game.branches = draft
        family = makeFamily(draft)
        game.view = 'tree'
        d.close()
        move(child === 10 ? 9 : 10, child, { fresh: true })
      },
    },
    d,
  )
  draw()
}

;
const kinReadings = [
  [
    '香港廣東話',
    [
      [kinSource, '香港中文大學 · 粵語語法第 20 章 `20.3', '父母兩邊、伯叔姑姨、堂表、姻親、孫輩及甥姪。'],
      ['https://words.hk/zidin/舅母', '粵典 · 舅母', '常見讀音有 kau5 mou2 和 kau3 mou2。'],
      ['https://words.hk/zidin/姨丈', '粵典 · 姨丈', '香港口語常用變調 zoeng2。'],
      ['https://words.hk/zidin/新抱', '粵典 · 新抱', '廣東話的「新抱」指兒子的妻子。'],
      ['https://words.hk/zidin/曾祖父', '粵典 · 曾祖父', '「太爺」和「曾祖父」的關係。'],
      ['https://words.hk/zidin/妯娌', '粵典 · 妯娌', '區分描述關係的用語和當面稱呼。'],
      [
        'https://github.com/rime/rime-cantonese/blob/main/jyut6ping3.words.dict.yaml',
        '粵拼詞庫 · Rime Cantonese',
        '交叉核對拼音和口語變調。',
      ],
      [
        'https://littlechinesethings.wordpress.com/2019/01/26/relatives-in-cantonese/',
        'Little Chinese Things · 姻親用語',
        '補充夫家、外家口語例子，家庭習慣會有分別。',
      ],
    ],
  ],
  [
    '普通話',
    [
      ['https://zdic.net/ts/2019/05/15.html', '漢典 · 中國主要親屬關係簡表', '核對親屬分類、堂表和父母兩邊。'],
      ['https://zdic.net/hans/外曾祖', '漢典 · 外曾祖', '母親的祖父。'],
      [
        'https://sr.fzu.edu.cn/info/1010/4626.htm',
        '福州大學 · 中國人的稱謂',
        '核對姑姑、舅舅、舅媽、外甥等常用稱謂。',
      ],
      [
        'https://putonghua.szu.edu.cn/info/1014/2868.htm',
        '深圳大學普通話水平測試站 · 輕聲詞',
        '「爸爸、伯伯、姑姑」等第二個音節通常讀輕聲。',
      ],
      [
        'https://www.mdbg.net/chinese/dictionary?page=cedict',
        'MDBG · CC-CEDICT',
        '交叉核對漢語拼音。繁體字顯示，輕聲音節不加調號。',
      ],
    ],
  ],
  [
    'English',
    [
      [
        'https://dictionary.cambridge.org/dictionary/english/uncle',
        'Cambridge Dictionary · uncle',
        '比較當面稱呼 Uncle Ming 和介紹關係時所用的 my uncle。',
      ],
      [
        'https://dictionary.cambridge.org/dictionary/english/auntie',
        'Cambridge Dictionary · auntie',
        '家庭口語例子。',
      ],
      [
        'https://dictionary.cambridge.org/thesaurus/articles/your-relatives',
        'Cambridge · Your relatives',
        'cousin、niece、nephew、grandparents 等關係。',
      ],
      [
        'https://dictionary.cambridge.org/dictionary/english/sister-in-law',
        'Cambridge Dictionary · sister-in-law',
        '姻親可以有多條關係路徑。',
      ],
      [
        'https://dictionary.cambridge.org/dictionary/english/brother-in-law',
        'Cambridge Dictionary · brother-in-law',
        '姻親的英文簡稱及詳細介紹。',
      ],
    ],
  ],
]
function kinRules() {
  const examples = [
    [10, 3, '阿伯、舅父還是阿爸？', '選定阿明為對方，讓三個孩子輪流稱呼他。'],
    [10, 9, '同樣是 cousin，怎樣區分堂表親？', '先看兩人的爸爸是否兄弟，再比較兩個孩子的年齡。'],
    [10, 1, '兩種「奶奶」', '改由阿靜說話，比較兩種語言的稱謂。'],
    [3, 10, '長輩會怎樣稱呼晚輩？', '阿明向人介紹阿樂和請他吃飯時，會怎樣稱呼他？'],
  ]
  const d = pop(
    '玩法及資料來源',
    `<div class="guide">
 <p><b>自己出題</b>　在餐桌或家族樹上，先選說話的人，再選對方。按兩人之間的雙箭嘴可交換角色。按任何一人的名牌可更換角色。</p>
 <p><b>全班作答</b>　按「排座位」更換角色，選「口答」隱藏選項。按「出題卡」可下載同一份互動題目。請使用虛構角色，無須透露自己的家庭情況。</p>
 <p><b>進階挑戰</b>　按「選擇題型」，再選「進階關係」。在家族樹按「調整分支」，為孩子另選一位家長，觀察堂表關係如何改變。從樹上選出未入座的家人，系統會自動安排座位。座位已滿時，原來的角色會讓座。</p>
 <h3>試教一題</h3>${examples.map(([k, t, title, desc]) => btn('example ' + k + ' ' + t, face(k) + '<span><b>' + title + '</b><small>' + desc + '</small></span>' + ic('ArrowRight', 17))).join('')}
 <details><summary>各家的稱謂不同，怎樣判斷答案？</summary><p>答案以這個虛構家庭為例。在香港，有人稱外祖父為「阿公」，也有人稱「公公」。普通話也因地區而有「外公」、「姥爺」等稱謂。各家習慣不同，有些家長會跟隨孩子的稱呼。按「我家的稱呼」可記下別稱，別稱不計分。</p>
 <p>英文細分關係時用描述句。介紹時可以說 “He’s my uncle.”，打招呼時可以說 “Hi, Uncle Ming!”。稱呼同輩和晚輩時可以用名字。親屬關係較遠或各家習慣不同時，可先問對方慣用的稱呼。沒有統一稱謂的題目會標示「說明關係」。</p>
 <p>粵拼採一種常見讀音，數字標聲調。普通話用繁體字及漢語拼音，輕聲不標調。按喇叭圖示只會使用裝置的離線語音，不會以其他語言代讀。合成語音可能誤讀變調、人名或多音字，不宜用於讀音評核。</p></details>
 <details class="refs"><summary>資料來源及校對範圍</summary><p>親屬關係已參照親屬表核對。對白和練習為原創內容。以下網頁供教師延伸閱讀，按下連結才會連線。</p>${kinReadings.map(([lang, sources]) => '<h4>' + lang + '</h4>' + sources.map(([url, label, why]) => '<div>' + mainLink(url, label) + '<small>' + why + '</small></div>').join('')).join('')}</details>
 <p class="note">四代 24 位原創虛構角色，插畫以 ImageGen 製作。按說話者和對方的身分，共有 552 種配對，當中部分稱謂相同。家族樹只顯示部分家庭關係。私人別稱只保留在本頁，不會加入題目連結或下載檔案。</p>
 </div>`,
  )
  onKey(
    {
      example: (v) => {
        d.close()
        game.branches = [...kinDefault]
        family = kinBase
        aliases.clear()
        game.view = 'meal'
        game.language = 'zh'
        game.seats = [...seating]
        game.oral = false
        move(...v.split(' ').map(Number), { fresh: true })
      },
    },
    d,
  )
}
function kinSamples(tree) {
  const samples = new Map()
  for (const [k, t] of kinDeck([...new Set([10, 11, 9, 3, ...allKin])])) {
    const r = kinDescribe(kinRoute(k, t, tree))
    if (r.key !== 'path' && !samples.has(r.key)) samples.set(r.key, r)
  }
  return Object.keys(kinTerms)
    .map((k) => samples.get(k))
    .filter(Boolean)
}
function kinGlossary() {
  const list = kinSamples(family)
  const d = pop(
    '三語稱謂表',
    `<p class="note">下表列出這棵家族樹中常見的親屬關係。選一行即可用該兩位家人出題。</p>
 <input type="search" placeholder="搜尋爸爸的爸爸、cousin 或 gūgu" aria-label="搜尋關係、稱謂、英文、拼音或粵拼" autocomplete="off">
 <div class="glossary"></div>`,
    'glossBox',
  )
  const normalize = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f\s’'0-9-]/g, '')
      .toLowerCase()
  function draw() {
    const q = normalize($('input', d).value)
    $('.glossary', d).innerHTML =
      list
        .filter((r) =>
          normalize([r.zh, r.cmn, r.extra, r.jp, r.py, r.word, r.en, r.trail.join('的'), r.trail.join('嘅')].join(' ')).includes(q),
        )
        .map((r) =>
          btn(
            'demoKin ' + r.k + ' ' + r.t,
            `<span>${r.zh}<small>${r.jp}</small></span><span lang="zh-CN">${r.cmn}<small>${r.py}</small></span><span lang="en">${r.word}<small lang="zh-HK">${people[r.k].name} → ${people[r.t].name}</small></span>${ic('ChevronRight', 16)}`,
          ),
        )
        .join('') || '<p>請嘗試輸入較短的詞語。</p>'
  }
  $('input', d).addEventListener('input', draw)
  onKey(
    {
      demoKin: (v) => {
        d.close()
        move(...v.split(' ').map(Number), { fresh: true })
      },
    },
    d,
  )
  draw()
}

;
const stageRoot = $('#root')
let game = kinConfig(location.hash || stageRoot.dataset.lesson)
let family = makeFamily(game.branches)
let picked = '',
  first = -1,
  hinted = false
const aliases = new Map(),
  recent = new Set(),
  tried = new Set()
const state = () => relation(game.k, game.t, family)
const localKey = () => game.k + '-' + game.t
const defaultHint = () =>
  !game.oral && game.language !== 'en' && state().code.length > 1 && state().use !== 'path'
const seatNo = (n) => game.seats.indexOf(n) + 1
const pLabel = (n, lang = game.language) => (lang === 'en' ? people[n].en : people[n].name)
const shareSettings = () => ({ ...game, clue: hinted === defaultHint() ? undefined : hinted })
const roleClass = (n) => (n === game.k ? 'me' : 'them')
function explainGuess(r, guess, lang) {
  if (lang === 'en')
    return '你選了「' + guess + '」。請從 ' + people[r.k].en + ' 開始，沿着家族樹查看兩人的關係。'
  const wrong = kinIncorrect(r, lang).find((item) => item[lang] === guess)
  const route = wrong?.key
  const hint = {
    fB: '爸爸的哥哥',
    fb: '爸爸的弟弟',
    mB: '媽媽的兄弟',
    fS: '爸爸的姐姐',
    fs: '爸爸的妹妹',
    mS: '媽媽的姐姐',
    ms: '媽媽的妹妹',
    ff: '爸爸的爸爸',
    fm: '爸爸的媽媽',
    mf: '媽媽的爸爸',
    mm: '媽媽的媽媽',
    fBw: '爸爸的哥哥的太太',
    fbw: '爸爸的弟弟的太太',
    mBw: '媽媽的兄弟的太太',
    fSh: '爸爸的姊妹的丈夫',
    mSh: '媽媽的姊妹的丈夫',
  }[route]
  if (lang === 'zh' && hint) return '「' + guess + '」通常指' + hint + '。'
  return '你選了「' + guess + '」。沿着家族樹，看看兩人如何相連。'
}
function highlight(r) {
  return (picked || hinted) && first < 0 ? r.ids : []
}
function tipLine() {
  if (first !== -1)
    return `<p class="picking">${face(first)}${people[first].name}想稱呼誰？ ${btn('cancelPair', '取消')}</p>`
  return `<p>${ic('Hand', 17)} 先選說話的人，再選對方。</p>`
}
function stage(r) {
  const k = first < 0 ? r.k : first,
    t = first < 0 ? r.t : -1
  return game.view === 'meal'
    ? `<div id="table">${sceneTable(game.seats, k, t)}</div>${tipLine()}`
    : `<div class="treePanel">${treeTools()}${kinDiagram(family, k, t, highlight(r))}</div>${tipLine()}`
}
function pairStrip(r) {
  const chip = (n, who, label) =>
    btn(
      'pick ' + who,
      face(n) +
        `<span><small>${seatNo(n)} 號 · ${label}</small><b>${pLabel(n)}<em>${people[n].age} 歲</em></b></span>${ic('ChevronDown', 14)}`,
      `aria-label="${label}${people[n].name}，按此換人"`,
      'personChip ' + roleClass(n),
    )
  return `<div class="fromTo">${chip(r.k, 'from', '我是')}${btn('reverse', ic('ArrowLeftRight', 21), 'aria-label="交換角色" title="交換角色"', 'reverse')}${chip(r.t, 'to', '對方')}</div>`
}
function pathStrip(r) {
  const key = game.language
  let labels =
    key === 'cmn'
      ? r.mandarinTrail
      : key === 'en' && picked
        ? [...r.code].map((x) => kinStepNames[x][2])
        : r.trail
  if (!picked && labels.length === 1)
    labels = [
      { f: '父母', m: '父母', z: '子女', d: '子女', h: '配偶', w: '配偶' }[r.code] ||
        (kinOlder(r.t, r.k) ? '同胞 · 年長' : '同胞 · 年幼'),
    ]
  // A useful clue for parents, but not a one-word copy of the answer.
  if (!picked && !hinted) return ''
  const parts = r.ids.map(
    (n, i) =>
      `<span>${face(n)}<span>${i ? labels[i - 1] : { zh: '我', cmn: '我', en: 'me' }[key]}<small>${pLabel(n)} · ${people[n].age}</small></span></span>`,
  )
  return `<div class="relchain" aria-label="關係路線" lang="${kinLangs[key][1]}">${parts.join('<i>' + ic('ChevronRight', 16) + '</i>')}</div>`
}
function promptFor(r) {
  const person = kinMan(r.t) ? '他' : '她'
  const direct = game.language !== 'en' && (r.use === 'call' || r.use === 'older')
  return direct ? '我應怎樣稱呼' + person + '？' : person + '是我的甚麼人？'
}
function sayButton(lang, type, caption) {
  return btn(
    'say ' + lang + ' ' + type,
    ic('Volume2', 17),
    `aria-label="聽${kinLangs[lang][0]}${caption}" title="用裝置語音聽${caption}"`,
    'say',
  )
}
function summary(r) {
  const { k, t, zh, jp, cmn, py, word, en, greeting } = r
  const selected = picked !== 'show',
    correct = picked === r[game.language]
  const local = aliases.get(localKey())
  const status = !selected ? '揭曉答案' : correct ? '答對了！' : '請從說話的人開始，再找一次。'
  const other = selected && !correct ? explainGuess(r, picked, game.language) : ''
  const line = (lang, title, reading) => `<div class="sayrow" lang="${kinLangs[lang][1]}">
 <div><div class="languageTag" lang="zh-HK">${kinLangs[lang][0]}</div><h3>${title}</h3><small>${reading}</small></div>${sayButton(lang, 'word', '關係')}
 </div>`
  return `<div class="reveal">
 <div class="status" role="status">${ic(!selected || correct ? 'CircleCheck' : 'Lightbulb', 18)}${status}<small>${r.use === 'path' ? '說明關係' : '常用稱謂'}</small></div>
 <div class="langRows ${r.use === 'path' ? 'longWords' : ''}">${line('zh', zh, jp)}${line('cmn', cmn, py)}${line('en', word, greeting.intro)}</div>
 <p class="english" lang="en">${en}</p>
 ${other ? '<p class="thinkBack">' + esc(other) + '</p>' : ''}<p class="reason">${r.reason}</p>
 <details class="greet" ${!['custom', 'path', 'mutual'].includes(r.use) ? 'open' : ''}><summary>見面時可以怎樣說？</summary>
 <div>${Object.keys(kinLangs)
   .map((l) => `<span lang="${kinLangs[l][1]}">${greeting[l]}${sayButton(l, 'hello', '打招呼')}</span>`)
   .join('')}</div>
 ${['custom', 'path', 'mutual'].includes(r.use) ? '<p class="note">先打招呼，再問對方喜歡甚麼稱呼。</p>' : ''}</details>
 <p class="voiceNote note" role="status" hidden></p>
 </div>
 <div class="qaFt">${btn('compare', ic('Users', 17) + '換人比較', '', 'subtle')}${nextButton(t)}</div>
 ${kids.includes(game.k) && kids.every((k) => tried.has(k)) ? '<div class="relayDone">' + ic('CheckCheck', 16) + ' 你已試過三個角色。換一位家人，比較稱謂的變化。</div>' : ''}
 <div class="afterLine">${btn('alias', ic('Pencil', 15) + (local ? '我家稱為「' + esc(local) + '」' : '我家的稱呼'), '', 'aka')}${btn('again', ic('RotateCcw', 15) + '再試')}</div>`
}
function relayNext(t) {
  return kids.find((n) => n !== t && game.seats.includes(n) && !tried.has(n))
}
function nextButton(t) {
  const n = relayNext(t)
  return n !== undefined && kids.includes(game.k)
    ? act('pov ' + n, '輪到' + people[n].name + ic('ArrowRight', 17))
    : act('next', '下一題' + ic('ArrowRight', 17))
}
function playQuestion(r) {
  const lang = game.language
  const items = kinOptions(r, lang, game.seed)
  const choices = items
    .map((s, i) => btn('guess ' + i, `<span>${'ABC'[i]}</span><b>${s}</b>`, '', 'option'))
    .join('')
  const language = `<div class="pillset language" aria-label="答案語言">${Object.entries(kinLangs)
    .map(([k, [title]]) => btn('lang ' + k, title, 'aria-pressed="' + (lang === k) + '"'))
    .join('')}</div>`
  const oral = btn(
    'oral',
    ic(game.oral ? 'EyeOff' : 'MessageCircle', 16) + '口答',
    'aria-label="口答模式，收起選項" aria-pressed="' + game.oral + '"',
    'oral',
  )
  const badgeText =
    r.use === 'path' ? '說明關係' : game.oral ? '輪流說出答案' : '選出答案'
  return `<div class="cardQ ${picked ? 'done' : ''}">
 ${picked ? '' : '<div class="topQ">' + language + oral + '</div>'}
 ${pairStrip(r)}
 ${picked ? '' : `<div class="prompt"><h2 lang="zh-HK">${promptFor(r)}</h2><small>${badgeText}</small></div>`}
 ${pathStrip(r)}
 ${
   picked
     ? summary(r)
     : `<div class="choices ${lang} ${items.some((s) => s.length > 5) ? 'lengthy' : ''}" lang="${kinLangs[lang][1]}">${game.oral ? act('show', ic('Eye', 19) + '揭曉答案') : choices}</div>
 <div class="qaFt askFt">${btn('hint', ic(hinted ? 'EyeOff' : 'Lightbulb', 17) + (hinted ? '收起提示' : '看線索'), 'aria-pressed="' + hinted + '"')}${!game.oral ? btn('show', '揭曉答案', '', 'smallReveal') : ''}${btn('next', ic('Shuffle', 17) + '抽一題', '', 'subtle')}</div>`
 }
 </div>`
}
function chooseSecond() {
  return `<div class="cardQ waiting" role="status">${face(first)}<small>這次我是</small><h2>${people[first].name}</h2><p>再選一位家人，便可出題。</p>${btn('cancelPair', '取消選擇', '', 'subtle')}</div>`
}
function kinJump(r) {
  const focus = first >= 0 ? first : r.k
  const cue = first >= 0 ? '再選一位家人' : ic('ArrowRight', 17) + face(r.t) + people[r.t].name
  return `<div class="kin-jump"><div>${face(focus)}${people[focus].name} ${cue}</div>
 ${first >= 0 ? btn('cancelPair', ic('X', 16) + '取消') : btn('jump', `<span>${picked ? '看答案' : '作答'} ${ic('ChevronDown', 16)}</span><span>看圖 ${ic('ChevronUp', 16)}</span>`)}
 </div>`
}
function checkKinJump() {
  const jump = $('.kin-jump')
  if (!jump || !jump.offsetWidth) return
  const q = $('.cardQ').getBoundingClientRect(),
    header = $('.intro').getBoundingClientRect()
  const atQuiz =
    scrollY > 18 && ((header.bottom < 15 && q.top < innerHeight * 0.55) || q.bottom <= innerHeight + 15)
  jump.classList.toggle('at-answer', atQuiz)
}
function layoutKinJump() {
  const jump = $('.kin-jump'),
    q = $('.cardQ')
  if (!jump || !q) return
  const contentBottom = q.getBoundingClientRect().bottom + scrollY - (jump.hidden ? 0 : jump.offsetHeight + 7)
  jump.hidden = contentBottom <= innerHeight - 8
  checkKinJump()
}
function jumpKinQuiz() {
  const jump = $('.kin-jump'),
    answer = jump && !jump.classList.contains('at-answer')
  window.scrollTo(
    0,
    answer ? Math.max(0, scrollY + $('.cardQ').getBoundingClientRect().top - jump.offsetHeight - 10) : 0,
  )
  checkKinJump()
}
addEventListener('scroll', checkKinJump, { passive: true })
addEventListener('resize', layoutKinJump, { passive: true })
function render(scroll = false, resetTree = false) {
  document.title = '怎樣稱呼親戚？ · DD365 / 2027'
  stopKin()
  const r = state(),
    old = $('.treeScroll', stageRoot)
  const remember = old && !resetTree ? { zoom: old.dataset.zoom, left: old.scrollLeft, top: old.scrollTop } : null
  const isTree = game.view === 'tree'
  const prevFocus = document.activeElement?.dataset?.key
  try {
    const nextHash = '#' + kinCode(shareSettings())
    if (location.hash !== nextHash) history.replaceState(history.state, '', nextHash)
  } catch {}
  stageRoot.innerHTML = `<header class="bar"><div class="wrap">${brand('029', '團年飯 · 四代同堂')}<div class="buttonRow">
 ${btn('craft', ic('Brush', 18) + '<span>畫家族樹</span>', 'aria-label="創作我的家族樹"', 'craftEntry')}
 ${btn('rules', ic('CircleHelp', 19) + '<span>玩法</span>', 'aria-label="玩法及資料來源"')}
 ${btn('glossary', ic('BookOpen', 18) + '<span>三語表</span>', 'aria-label="三語稱謂表"')}
 ${btn('print', ic('Share2', 17) + '出題卡', 'aria-label="出題卡及課堂分享"' + (first >= 0 ? ' disabled' : ''), 'red')}</div></div></header>
 <main class="wrap ${isTree ? 'treeView' : ''}">
 <div class="intro"><h1>${first === -1 ? '怎樣稱呼親戚' : people[first].name + '想稱呼誰'}<span>？</span></h1>
 <div class="mapControls">
  <div class="pillset views" aria-label="場景">${btn('view meal', ic('Utensils', 17) + '餐桌', 'aria-pressed="' + !isTree + '"')}${btn('view tree', ic('Network', 17) + '家族樹', 'aria-pressed="' + isTree + '"')}</div>
  ${isTree ? btn('branches', ic('Pencil', 16) + '調整分支', '', 'mapEdit') : btn('arrange', ic('Armchair', 18) + '排座位', '', 'mapEdit')}
 </div></div>
 ${kinJump(r)}
 <div class="playground">
 <section class="round" aria-label="${isTree ? '家族樹' : '餐桌'}">${stage(r)}</section>
 <section class="play" aria-label="出題及作答" aria-live="polite">${first >= 0 ? chooseSecond() : playQuestion(r)}
 <div class="below">${btn('rounds', ic('Dices', 16) + '選擇題型')}<span>·</span>${btn('rules', ic('BookOpen', 16) + '玩法及出處')}</div></section>
 </div>
 <p class="discreet">四代 24 位虛構家人　·　${game.seats.length} 位入座　<span>各家庭的稱謂或有不同。</span></p>
 </main>`
  layoutKinJump()
  positionTree($('.treeScroll', stageRoot), first >= 0 ? first : r.k, remember)
  if (prevFocus && document.activeElement === document.body && document.body.matches(':focus-within') === false) {
    const same = $$('button', stageRoot).find((b) => b.dataset.key === prevFocus)
    if (same) same.focus({ preventScroll: true })
  }
  if (scroll)
    requestAnimationFrame(() => {
      const card = $('.cardQ')
      if (
        card &&
        (innerWidth < 820 || innerHeight < 805) &&
        (card.getBoundingClientRect().bottom > innerHeight - 8 || card.getBoundingClientRect().top < 0)
      )
        card.scrollIntoView({ block: 'start' })
    })
}

function move(k, t, { fresh = false, seed = 0, focus = true, resetTree = false } = {}) {
  if (!isKin(k) || !isKin(t) || k === t) return
  if (t !== game.t || fresh) tried.clear()
  if (fresh) recent.clear()
  game.seats = kinSeatPair(game.seats, k, t, game.k, game.t)
  Object.assign(game, { k, t, seed })
  picked = ''
  hinted = defaultHint()
  first = -1
  recent.add(localKey())
  render(focus, resetTree)
}
function reveal(value) {
  if (picked || first !== -1) return
  picked = value
  tried.add(game.k)
  render(true)
  $('.qaFt .action')?.focus({ preventScroll: true })
}
function drawNext(level) {
  const [k, t] = kinNext(game, family, recent, level)
  move(k, t, { seed: Math.floor(Math.random() * 6), resetTree: true })
}
function rounds() {
  const d = pop(
    '選擇題型',
    `<p class="note">從在座的 ${game.seats.length} 位家人中隨機抽出兩人。你也可以在圖中選出兩人。</p>
 <div class="roundTypes">
 ${btn('draw simple', ic('Dices', 25) + '<span><b>日常稱謂</b><small>先認識父母、兄弟姊妹、伯叔舅姨和堂表親。</small></span>' + ic('ArrowRight'))}
 ${btn('draw long', ic('Waypoints', 25) + '<span><b>進階關係</b><small>沿着家族樹，說明不同分支的親屬關係。</small></span>' + ic('ArrowRight'))}
 ${btn('classic', face(3) + '<span><b>同一個阿明</b><small>重新開始團年飯，讓三個孩子輪流稱呼親人。</small></span>' + ic('ArrowRight'))}</div>
 <p class="note">如果在座的家人沒有這種關係，系統會從其他組合中抽一題。</p>`,
  )
  onKey(
    {
      draw: (v) => {
        d.close()
        drawNext(v)
      },
      classic: () => {
        d.close()
        game = kinConfig()
        family = kinBase
        aliases.clear()
        move(10, 3, { fresh: true })
      },
    },
    d,
  )
}
function pickOne(which) {
  const from = which === 'from',
    other = from ? game.t : game.k
  const group = (ns) =>
    `<div class="roster">${ns.map((n) => btn('choose ' + n, person(n), n === other ? 'disabled' : `aria-pressed="${n === (from ? game.k : game.t)}"`)).join('')}</div>`
  const d = pop(
    from ? '誰先開口？' : '想稱呼誰？',
    `<div class="miniStep">同桌的家人</div>${group(game.seats)}<div class="miniStep">請另一位入座</div>${group(allKin.filter((n) => !game.seats.includes(n)))}<p class="note">每題須選兩位不同的家人。座位已滿時，原來的角色會讓座。</p>`,
    'pickerBox',
  )
  onKey(
    {
      choose: (n) => {
        d.close()
        move(from ? +n : game.k, from ? game.t : +n, { resetTree: true })
      },
    },
    d,
  )
}
function expandTree() {
  let pending = first
  const d = pop('四代家族樹', '<div class="treePanel"></div>', 'fullTree')
  const el = $('.treePanel', d)
  const draw = () => {
    const old = $('.treeScroll', el)
    const memo = old ? { zoom: old.dataset.zoom, left: old.scrollLeft, top: old.scrollTop } : null
    el.innerHTML =
      treeTools(true) +
      kinDiagram(
        family,
        pending < 0 ? game.k : pending,
        pending < 0 ? game.t : -1,
        pending < 0 ? highlight(state()) : [],
        true,
      ) +
      `<p>${pending >= 0 ? people[pending].name + '想稱呼誰？請再選一人。' : '選兩位家人出題。'}</p>`
    positionTree($('.treeScroll', el), game.k, memo)
  }
  onKey(
    {
      bigperson: (id) => {
        if (pending < 0 || pending === +id) {
          pending = pending === +id ? -1 : +id
          draw()
        } else {
          d.close()
          move(pending, +id, { resetTree: true })
        }
      },
    },
    d,
  )
  draw()
}
function compare() {
  const t = game.t
  const pool = [...new Set([...kids, game.k, ...game.seats])].filter((n) => n !== t && game.seats.includes(n))
  const d = pop(
    '同樣是' + people[t].name + '，為甚麼稱謂會改變？',
    `<div class="comparison">${pool
      .map((k) => {
        const r = relation(k, t, family)
        return btn(
          'fromRow ' + k,
          person(k) +
            ic('ArrowRight', 16) +
            `<span class="pair"><b>${r.zh}　<span lang="zh-CN">${r.cmn}</span></b><em lang="en">${r.word}</em><small>${r.trail.join('的')}</small><small lang="en">${r.en}</small></span>`,
          'aria-pressed="' + (game.k === k) + '"',
        )
      })
      .join('')}</div><p class="note">從左至右比較廣東話和普通話稱謂，再看英文的親屬關係。選一行，以該人物的身分作答。</p>`,
  )
  onKey(
    {
      fromRow: (k) => {
        d.close()
        move(+k, t, { resetTree: true })
      },
    },
    d,
  )
}
function newAlias() {
  const r = state()
  const d = pop(
    '家人怎樣稱呼對方？',
    `<p>遊戲採用「${r.zh}」。${r.extra ? '也有人用「' + r.extra + '」。' : ''}你可以記下家人的稱呼。</p>
 <label class="aliasField">只填稱呼，無須填寫真名<input maxlength="12" type="text" autocomplete="off" placeholder="留空即可清除" value="${esc(aliases.get(localKey()))}"></label>
 <p class="note">別稱只適用於這兩位家人，不會改動答案、出現在出題卡上或由語音讀出。重新載入頁面後，別稱便會清除。</p>${act('store', '記下' + ic('Check'))}`,
  )
  const input = $('input', d)
  const save = () => {
    const v = input.value.trim()
    if (v) aliases.set(localKey(), v)
    else aliases.delete(localKey())
    d.close()
    render()
  }
  onKey({ store: save }, d)
  input.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing) save()
  }
}
onKey({
  craft: () => FamilyStudio.open(),
  jump: jumpKinQuiz,
  view: (v) => {
    game.view = v
    render()
  },
  person: (v) => {
    if (first === +v) {
      first = -1
      render()
      return
    }
    if (first === -1) {
      first = +v
      render()
      return
    }
    move(first, +v)
  },
  cancelPair: () => {
    first = -1
    render()
  },
  pick: pickOne,
  reverse: () => move(game.t, game.k, { resetTree: true }),
  pov: (v) => move(+v, game.t, { resetTree: true }),
  lang: (v) => {
    game.language = v
    hinted = defaultHint()
    render()
  },
  oral: () => {
    game.oral = !game.oral
    hinted = defaultHint()
    render()
  },
  hint: () => {
    hinted = !hinted
    render()
  },
  guess: (v) => reveal(kinOptions(state(), game.language, game.seed)[+v]),
  show: () => reveal('show'),
  again: () => {
    picked = ''
    hinted = false
    render(true)
  },
  next: () => drawNext('simple'),
  rounds,
  compare,
  arrange: arrangeSeats,
  branches: adjustTree,
  zoom: (_, b) => {
    zoomTree(b, 'large')
    layoutKinJump()
  },
  fit: (_, b) => {
    zoomTree(b, 'fit')
    layoutKinJump()
  },
  expand: expandTree,
  alias: newAlias,
  glossary: kinGlossary,
  rules: kinRules,
  say: (v, b) => {
    const r = state(),
      [lang, kind] = v.split(' ')
    const text = kind === 'hello' ? r.greeting[lang] : lang === 'en' ? r.greeting.intro : r[lang]
    sayKin(lang, text, $('.voiceNote'), b)
  },
  print: () => printChallenge(state()),
})
recent.add(localKey())
hinted = game.clue ?? defaultHint()
if (stageRoot.dataset.open !== 'studio' && location.hash !== '#studio') render()

;
// All exports are drawn from the same lookup as the live round. Household aliases stay on this page.
let artReady
function loadPortraits() {
  if (!artReady)
    artReady = Promise.all(
      ['family', 'extra'].map(async (sheet) => {
        const pic = new Image()
        pic.src = process.env.NEXT_PUBLIC_BASE_PATH + '/work/resources/art/' + sheet + '.webp'
        await pic.decode()
        return pic
      }),
    ).catch((err) => {
      artReady = null
      throw err
    })
  return artReady
}
function cardPortrait(ctx, sheets, i, x, y, s, bg) {
  const art = sheets[Math.floor(i / 12)],
    w = art.width / 4,
    h = art.height / 3
  ctx.save()
  ctx.beginPath()
  ctx.arc(x, y, s / 2 + Math.max(3, s * 0.035), 0, Math.PI * 2)
  ctx.fillStyle = bg
  ctx.fill()
  ctx.beginPath()
  ctx.arc(x, y, s / 2, 0, Math.PI * 2)
  ctx.clip()
  ctx.drawImage(art, (i % 4) * w, Math.floor((i % 12) / 4) * h, w, h, x - s / 2, y - s / 2, s, s)
  ctx.restore()
}
function kinTrio(r) {
  if (r.t === 3 && kids.includes(r.k) && kids.every((n) => game.seats.includes(n))) return kids
  return [...new Set([r.k, ...kids, ...game.seats])]
    .filter((n) => game.seats.includes(n) && n !== r.t)
    .slice(0, 3)
}
function pngBlob(cv) {
  return new Promise((resolve, reject) =>
    cv.toBlob((b) => (b ? resolve(b) : reject(new Error('PNG encode failed'))), 'image/png'),
  )
}
async function createCard(r, many, answer) {
  const sheets = await loadPortraits()
  const trio = kinTrio(r)

  const cv = document.createElement('canvas')
  cv.width = 1080
  cv.height = 1350
  const ctx = cv.getContext('2d')
  const red = '#a72420',
    wine = '#711c18',
    ivory = '#fff8e8',
    soft = '#f9e6c9',
    ink = '#492721',
    green = '#126554',
    sun = '#ffcb51'
  function rect(x, y, w, h, radius, fill) {
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, radius)
    ctx.fillStyle = fill
    ctx.fill()
  }
  function disc(x, y, r, fill) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    ctx.fillStyle = fill
    ctx.fill()
  }
  function say(s, x, y, w, px, color = ink, align = 'center', weight = 750) {
    ctx.fillStyle = color
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.font = weight + ' ' + px + 'px ' + fm
    const wide = ctx.measureText(s).width
    if (wide > w) ctx.font = weight + ' ' + Math.floor((px * w) / wide) + 'px ' + fm
    ctx.fillText(s, x, y, w)
  }
  function drawFace(i, x, y, s, bg = ivory) {
    cardPortrait(ctx, sheets, i, x, y, s, bg)
  }
  function spark(x, y, s, color = sun) {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(s, s)
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, -1)
    ctx.quadraticCurveTo(0.08, -0.08, 1, 0)
    ctx.quadraticCurveTo(0.08, 0.08, 0, 1)
    ctx.quadraticCurveTo(-0.08, 0.08, -1, 0)
    ctx.quadraticCurveTo(-0.08, -0.08, 0, -1)
    ctx.fill()
    ctx.restore()
  }
  const { k, t, zh, trail, word, cmn, py, jp, en } = r
  const choices = kinOptions(r, game.language, game.seed)
  const a = people[k],
    b = people[t]
  ctx.fillStyle = red
  ctx.fillRect(0, 0, 1080, 1350)
  for (let x = 10; x < 1080; x += 22) for (let y = 10; y < 1350; y += 22) disc(x, y, 2, '#ea764348')
  rect(27, 27, 1026, 1296, 70, sun)
  rect(30, 30, 1020, 1290, 68, red)
  rect(55, 55, 970, 1240, 52, ivory)
  ctx.save()
  ctx.translate(110, 119)
  ctx.rotate(Math.PI / 4)
  for (const x of [-24, 3]) for (const y of [-24, 3]) rect(x, y, 21, 21, 4, red)
  ctx.restore()
  say('DD365   /   029', 161, 120, 350, 36, red, 'left', 900)
  rect(728, 87, 249, 68, 34, answer ? green : red)
  say(answer ? '答案  /  Answer' : '題目  /  Quiz', 852, 122, 218, 29, ivory)
  const direct = r.use === 'call' || r.use === 'older'
  const cap = many
    ? trio.every((n) => ['call', 'older'].includes(relation(n, r.t, family).use))
      ? '三人怎樣稱呼' + b.name + '？'
      : '他們怎樣介紹' + b.name + '？'
    : a.name + (direct ? '怎樣稱呼' : '怎樣介紹') + b.name + '？'
  say(cap, 540, 245, 890, 88, wine, 'center', 900)
  say(
    many ? 'Who is ' + b.en + ' to each of them?' : 'Who is ' + b.en + ' to ' + a.en + '?',
    540,
    333,
    879,
    39,
    ink,
    'center',
    600,
  )
  if (many) {
    disc(540, 527, 156, sun)
    drawFace(t, 540, 527, 278)
    rect(404, 636, 272, 65, 33, red)
    say(b.name + '  ' + b.en, 540, 669, 233, 35, ivory)
    spark(289, 489, 52)
    spark(355, 588, 21, red)
    spark(788, 548, 60)
    spark(730, 453, 25, red)
    trio.forEach((child, i) => {
      const c = people[child],
        caseR = relation(child, t, family)
      const y = 800 + i * 159
      rect(95, y - 70, 890, 140, 36, i === 1 ? '#f5dfba' : '#f8e9cf')
      drawFace(child, 178, y, 107)
      say(c.name + ' · ' + c.age + ' 歲', 253, y - 25, 343, 38, ink, 'left')
      say(caseR.trail.join(' → '), 253, y + 25, 365, 29, wine, 'left', 650)
      rect(638, y - 55, 317, 110, 27, answer ? green : sun)
      if (answer) {
        say(caseR.zh + ' · ' + caseR.cmn, 796, y - 19, 287, 36, ivory)
        say(caseR.word, 796, y + 24, 278, 27, ivory)
      } else say('？', 796, y, 172, 63, ink)
    })
  } else {
    spark(131, 418, 28)
    spark(930, 653, 40, sun)
    drawFace(k, 306, 551, 265, sun)
    drawFace(t, 774, 551, 265, sun)
    say('→', 540, 562, 169, 101, red)
    say(a.name + '  ' + a.en + '　' + a.age + ' 歲', 306, 728, 353, 40, red)
    say(b.name + '  ' + b.en + '　' + b.age + ' 歲', 774, 728, 351, 40, red)
    rect(102, 786, 876, 118, 36, soft)
    say('我  →  ' + trail.join('  →  '), 540, 846, 809, 49, ink)
    if (answer) {
      const choice = [
        ['廣東話', zh, jp],
        ['普通話', cmn, py],
        ['English', word, r.greeting.intro],
      ]
      for (const [i, [name, label, sound]] of choice.entries()) {
        const y = 959 + i * 76
        say(name, 118, y, 130, 28, red, 'left')
        say(label, 264, y, 365, 43, green, 'left', 860)
        say(sound, 940, y, 289, 27, ink, 'right', 610)
      }
      say(en, 540, 1170, 847, 31, wine)
    } else {
      if (game.oral) {
        say('輪到你了！', 540, 1015, 850, 64, red)
        say(kinLangs[game.language][0] + '　·　請先介紹對方，再打招呼。', 540, 1110, 835, 35, ink)
      } else if (choices.some((v) => v.length > 5)) {
        choices.forEach((s, i) => {
          const y = 968 + i * 83
          rect(104, y - 35, 872, 71, 20, red)
          say('ABC'[i], 157, y, 43, 30, sun)
          say(s, 206, y, 742, 35, ivory, 'left')
        })
      } else
        choices.forEach((s, i) => {
          const x = 245 + i * 295
          rect(x - 132, 951, 264, 203, 35, red)
          say('ABC'[i], x, 1007, 150, 34, sun)
          say(s, x, 1083, 233, 63, ivory, 'center', 900)
        })
    }
  }
  say(
    answer
      ? many
        ? '廣東話 · 普通話 · English　｜　你的家人怎樣稱呼對方？'
        : '你的家人怎樣稱呼對方？　·　各家的稱謂或有不同。'
      : kinLangs[game.language][0] + '　·　怎樣稱呼親戚？',
    540,
    1243,
    871,
    33,
    '#754b3a',
  )
  return pngBlob(cv)
}
async function createTreeCard(r, answer) {
  const sheets = await loadPortraits()
  const cv = document.createElement('canvas'),
    ctx = cv.getContext('2d')
  cv.width = 2400
  cv.height = 1696
  const { w, h, nodes } = kinTreeLayout(family)
  const scale = Math.min(2298 / w, 1285 / h)
  const top = 180
  const red = '#90211c',
    ink = '#39241d',
    green = '#126554',
    sun = '#ffd259'
  const label = (s, x, y, max, px, color = ink, align = 'center', weight = 750) => {
    ctx.fillStyle = color
    ctx.textAlign = align
    ctx.textBaseline = 'middle'
    ctx.font = weight + ' ' + px + 'px ' + fm
    if (ctx.measureText(s).width > max)
      ctx.font = weight + ' ' + Math.max(10, Math.floor((px * max) / ctx.measureText(s).width)) + 'px ' + fm
    ctx.fillText(s, x, y, max)
  }
  const fill = (x, y, w, h, color, rad = 30) => {
    ctx.beginPath()
    ctx.roundRect(x, y, w, h, rad)
    ctx.fillStyle = color
    ctx.fill()
  }
  fill(0, 0, 2400, 1696, '#fff7e6', 0)
  fill(45, 42, 2310, 1400, '#fffdfa', 48)
  label('DD365   /   029     ·     四代家族樹', 105, 118, 800, 51, red, 'left', 860)
  label('♥  夫妻', 1440, 119, 198, 36, red)
  label('┬  子女', 1660, 119, 198, 36, ink)
  fill(1800, 81, 211, 76, sun, 38)
  label('說話者', 1906, 119, 170, 36, ink)
  fill(2050, 81, 223, 76, green, 38)
  label('對方', 2161, 119, 180, 36, '#fffdfa')
  const host = document.createElement('div')
  host.innerHTML = kinDiagram(family, r.k, r.t, answer ? r.ids : [])
  // Reuse the screen geometry, including each real couple and branching point.
  ctx.save()
  ctx.translate((2400 - w * scale) / 2, top)
  ctx.scale(scale, scale)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const path of $$('.kinLines>path', host)) {
    const high = path.classList.contains('on')
    ctx.lineWidth = high ? 4 : 1.9
    ctx.strokeStyle = high ? green : path.classList.contains('couple') ? '#d2857e' : '#b8976b'
    ctx.stroke(new Path2D(path.getAttribute('d')))
  }
  for (const g of $$('.kinLines>g', host)) {
    const [, x, y] = g.getAttribute('transform').match(/translate\(([\d.]+) ([\d.]+)\)/)
    ctx.save()
    ctx.translate(+x, +y)
    ctx.beginPath()
    ctx.arc(0, 0, 9, 0, Math.PI * 2)
    ctx.fillStyle = '#fffdfa'
    ctx.fill()
    ctx.fillStyle = '#c44740'
    ctx.fill(new Path2D($('.heart', g).getAttribute('d')))
    ctx.restore()
  }
  for (const n of allKin) {
    const { x, y } = nodes[n],
      me = n === r.k,
      them = n === r.t,
      p = people[n]
    const tint = me ? sun : them ? green : answer && r.ids.includes(n) ? '#67bba2' : '#e9d9bd'
    cardPortrait(ctx, sheets, n, x, y, 59, tint)
    if (me || them) fill(x - 34, y + 32, 68, 25, tint, 13)
    label(p.name, x, y + 45, 68, 18, them ? '#fff' : ink)
    label(p.age + ' 歲', x, y + 68, 65, 14, '#624736')
  }
  ctx.restore()
  fill(45, 1467, 2310, 184, red, 41)
  const who = people[r.k].name + '  →  ' + people[r.t].name
  label(who, 106, 1559, 555, 67, sun, 'left', 860)
  label(
    answer
      ? r.zh + '   ·   ' + r.cmn + '   ·   ' + r.word
      : '我是' + people[r.k].name + '，怎樣介紹' + people[r.t].name + '？',
    758,
    1527,
    1500,
    48,
    '#fff8e6',
    'left',
  )
  label(
    answer ? r.en : '試用廣東話、普通話和英語介紹對方，再交換角色。',
    758,
    1594,
    1500,
    36,
    '#fff8e6',
    'left',
    570,
  )
  return pngBlob(cv)
}
function printChallenge(r) {
  const trio = kinTrio(r)
  const haveThree = trio.length === 3
  let mode =
    game.view === 'tree'
      ? 'tree'
      : haveThree && r.t === 3 && kids.includes(game.k) && game.language === 'zh' && !game.oral
        ? 'three'
        : 'single'
  let answer = false,
    preview,
    idx = 0,
    blob,
    name
  const d = pop(
    '出題卡及課堂分享',
    `<div class="cardModes">
  <div class="pillset" aria-label="版面">${btn('layout single', '單題')}${haveThree ? btn('layout three', '三人') : ''}${btn('layout tree', '家族樹')}</div>
  <div class="pillset" aria-label="是否顯示答案">${btn('showQ q', '題目')}${btn('showQ a', '解答')}</div></div>
  <img class="exported" alt=""><div class="note" role="status">正在準備圖片…</div>
  <div class="buttonRow">${act('file', ic('ImageDown') + '下載圖片', 'disabled')}${btn('share', ic('Share2') + '分享', 'hidden', 'subtle')}</div>
  <div class="keepGame"><div>${btn('lesson', ic('Download', 18) + '同桌互動題')}${btn('worksheet', ic('Printer', 18) + 'A4 課堂紙')}</div><small>互動題會保留座位和家族樹。課堂紙共兩頁，第一頁供學生使用，第二頁供教師參考。兩者均不會包含家庭別稱。</small></div>`,
    'shareBox',
  )
  const img = $('img', d),
    file = $('[data-key="file"]', d),
    share = $('[data-key="share"]', d),
    note = $('[role="status"]', d)
  const fileData = () => ({ files: [new File([blob], name, { type: 'image/png' })] })
  async function update() {
    const turn = ++idx,
      many = mode === 'three',
      tree = mode === 'tree'
    file.disabled = true
    share.hidden = true
    img.hidden = true
    note.textContent = '正在準備圖片…'
    for (const b of $$('button[data-key^="layout "],button[data-key^="showQ "]', d))
      b.setAttribute(
        'aria-pressed',
        String(['layout ' + mode, answer ? 'showQ a' : 'showQ q'].includes(b.dataset.key)),
      )
    try {
      const pic = await (tree ? createTreeCard(r, answer) : createCard(r, many, answer))
      if (turn !== idx || !d.open) return
      name =
        '029-' +
        (tree ? '家族樹-' : '') +
        (many ? '三個角度' : people[r.k].name) +
        '-' +
        people[r.t].name +
        '-' +
        (answer ? '解答' : '題目') +
        '.png'
      img.alt =
        (tree ? '家族樹 · ' : '') +
        (many ? '三個角度' : people[r.k].name) +
        '，怎樣介紹' +
        people[r.t].name +
        '？' +
        (answer
          ? (many ? trio : [r.k])
              .map((k) => {
                const a = relation(k, r.t, family)
                return people[k].name + '的答案是' + a.zh + '、' + a.cmn + '、' + a.word
              })
              .join('，')
          : '')
      blob = pic
      if (preview) URL.revokeObjectURL(preview)
      preview = URL.createObjectURL(pic)
      img.src = preview
      img.classList.toggle('treePNG', tree)
      img.hidden = false
      file.disabled = false
      note.textContent = (tree ? '2400 × 1696 PNG · 橫向 A4' : '1080 × 1350 PNG') + ' · 只用虛構人物'
      try {
        share.hidden = !navigator.canShare?.(fileData())
      } catch {}
    } catch (e) {
      note.textContent = '未能匯出圖片。請用完整瀏覽器再試。'
    }
  }
  onKey(
    {
      layout: (v) => {
        mode = v
        update()
      },
      showQ: (v) => {
        answer = v === 'a'
        update()
      },
      file: () => saveBlob(blob, name),
      worksheet: () => {
        d.close()
        kinWorksheet()
        window.print()
      },
      lesson: () => downloadLesson(shareSettings()),
      share: async () => {
        try {
          await navigator.share(fileData())
        } catch (e) {
          if (e.name !== 'AbortError') note.textContent = '請先下載圖片，再在分享時選取該圖片。'
        }
      },
    },
    d,
  )
  d.addEventListener('close', () => {
    if (preview) URL.revokeObjectURL(preview)
  })
  update()
}

;
// Printing a lesson always uses the actual seats and family, even for a
// restored offline challenge. No inputs, guesses or aliases enter the pages.
function kinWorksheet() {
  if (FamilyStudio.active()) return FamilyStudio.print()
  const r = state(),
    back = relation(r.t, r.k, family)
  const who = (n) => `${seatNo(n)} 號 ${people[n].name}`
  const heading = (x, letter) => `<h3><i>${letter}</i>${who(x.k)}　→　${who(x.t)}</h3>`
  const openQ = (x, i) =>
    `<section class="paperQ">${heading(x, i)}${['廣東話', '普通話', 'English'].map((l) => `<div>${l}<span></span></div>`).join('')}</section>`
  function sheetAnswer(x, i) {
    const row = (lang, word, sound, hello) =>
      `<div class="talkLine"><small>${lang}</small><b>${word}</b> <span>${sound}</span><p>${hello}</p></div>`
    return `<section class="paperAnswer">${heading(x, i)}<div class="paperTrail">由我數起　${x.trail.join(' → ')}</div>
  ${row('廣東話', x.zh, x.jp, x.greeting.zh)}${row('普通話', x.cmn, x.py, x.greeting.cmn)}
  ${row('English', x.word, x.greeting.intro, x.greeting.en)}
  <p class="paperReason">${x.reason}</p></section>`
  }
  const kinSheet = (answer) => `<article class="kinPage">
  <header><div>${brand('029')}<b>怎樣稱呼親戚？</b></div><em>${answer ? '02　答案 · 教師參考' : '01　學生用紙 · 口答或填寫'}</em></header>
  <h2>${answer ? '交換角色後，應怎樣介紹對方？' : people[r.k].name + '怎樣介紹' + people[r.t].name + '？'}</h2>
  <div class="printExplain">${answer ? '沿深色線從兩端輪流出發。向上找父母，向下找子女，橫向比較兄弟姊妹的長幼。' : '先在餐桌上找出兩人，再沿家族樹畫線連接兩人。請輪流介紹對方，然後互相打招呼。'}</div>
  <div class="kitTree">${kinDiagram(family, r.k, r.t, answer ? r.ids : [])}</div>
  <div class="kinLegend"><b>♥</b> 夫妻　　 ┬　親子　　　 按年齡分辨長幼　　<span>同一條支線連接兄弟姊妹</span></div>
  ${
    answer
      ? `<div class="kitKeys">${sheetAnswer(r, 'A')}${sheetAnswer(back, 'B')}</div>`
      : `<div class="kitTask"><div class="paperSeats">${sceneTable(game.seats, r.k, r.t, false, -1, true).replaceAll('shade', 'printShade').replaceAll('blue', 'printBlue')}
   <p>餐桌旁有 ${game.seats.length} 位家人。按座位號碼找人。A 題由${people[r.k].name}介紹對方，B 題交換角色。</p></div>
   <div class="kitBlanks">${openQ(r, 'A')}${openQ(back, 'B')}</div></div>`
  }
  <div class="kitMore">${answer ? '<b>追問</b>　交換座位會改變親屬關係嗎？座位不影響關係。交換角色後，要從新的說話者出發，再找出兩人的關係。' : '<b>請你出題</b>　我是 ＿＿＿ 號，想介紹 ＿＿＿ 號。對方是我的 ＿＿＿＿＿＿＿＿。'}</div>
  <footer>${answer ? '以上例句示範如何介紹親屬和打招呼。各家的稱呼或有不同，表示親屬關係的詞語未必適合當面使用。' : '請只使用圖中的虛構人物，無須填寫真名或家庭資料。'}<b>DD365　/　029</b></footer>
 </article>`
  $('#kinPrint')?.remove()
  const section = document.createElement('div')
  section.id = 'kinPrint'
  section.innerHTML = kinSheet(false) + kinSheet(true)
  document.body.append(section)
}
window.addEventListener('beforeprint', kinWorksheet)
window.addEventListener('afterprint', () => $('#kinPrint')?.remove())

;
// Personal artwork is separate from the fixed, researched quiz family.
// A parent edge points to a child, never the reverse. No gender, legal status,
// relationship title or biological tie is inferred from a picture.
const FolkModel = (() => {
  const limit = {
    nodes: 32,
    stamps: 45,
    edges: 96,
    strokes: 600,
    points: 100000,
    photo: 24 * 1024 * 1024,
    project: 64 * 1024 * 1024,
  }
  const themes = ['harbour', 'grove', 'moon', 'paper']
  const tones = ['#f2ae37', '#58af89', '#eb836b', '#64a7d0', '#a88bd3', '#ed9eaf']
  const colors = [
    '#343331',
    '#d4453e',
    '#f08827',
    '#fac440',
    '#267956',
    '#388bbf',
    '#8155b9',
    '#df6795',
    '#a96943',
    '#fffef7',
  ]
  const labels = [
    '心心',
    '星星',
    '洋紫荊',
    '紙飛機',
    '小貓',
    '小狗',
    '白兔',
    '鸚鵡',
    '叮叮',
    '的士',
    '小屋',
    '蛋撻',
    '太陽',
    '彩虹',
    '燈籠',
    '金魚',
  ]
  const kinds = {
    up: '家長',
    down: '子女',
    sib: '兄弟姊妹',
    mate: '伴侶',
    care: '照顧者',
    ward: '受照顧的人',
    other: '其他家人',
  }
  const edges = ['parent', 'mate', 'sib', 'care', 'other']
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
  const page = (d) => (d.shape === 'tall' ? { w: 1080, h: 1350 } : { w: 1440, h: 1080 })
  const clean = (t, max) =>
    Array.from(
      String(t ?? '')
        .replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '')
        .trim(),
    )
      .slice(0, max)
      .join('')
  const find = (d, id) => [...d.nodes, ...d.stamps].find((n) => n.id === id)
  const nextId = (d) => Math.max(0, ...d.nodes.map((n) => n.id), ...d.stamps.map((n) => n.id)) + 1
  const empty = (shape) => ({
    v: 1,
    shape,
    theme: 'harbour',
    title: '我的家族樹',
    message: '',
    nodes: [],
    edges: [],
    stamps: [],
    strokes: [],
    size: 1,
    manual: false,
  })
  const copy = (d) => ({
    ...d,
    nodes: d.nodes.map((x) => ({ ...x })),
    edges: d.edges.map((x) => ({ ...x })),
    stamps: d.stamps.map((x) => ({ ...x })),
    strokes: [...d.strokes],
  })
  function node(id, name, art, tint = 0) {
    return { id, name, art, tint, x: 0, y: 0 }
  }
  function levels(d) {
    // Group only explicit same-generation ties. A shared child does not
    // imply that its parents are a couple.
    const group = new Map(d.nodes.map((n) => [n.id, n.id]))
    for (const { a, b, kind } of d.edges) {
      if (!group.has(a) || !group.has(b) || a === b) throw Error('請選擇兩位不同的家人。')
      if (!['mate', 'sib'].includes(kind)) continue
      const from = group.get(b),
        to = group.get(a)
      for (const [key, val] of group) if (val === from) group.set(key, to)
    }
    const children = new Map([...group.values()].map((i) => [i, []]))
    for (const e of d.edges)
      if (['parent', 'care'].includes(e.kind)) children.get(group.get(e.a)).push(group.get(e.b))
    const active = new Set(),
      done = new Map()
    function depth(id) {
      if (done.has(id)) return done.get(id)
      if (active.has(id)) throw Error('這條連線會令輩分出現矛盾。請交換方向，或選「其他家人」。')
      active.add(id)
      const height = Math.max(0, ...children.get(id).map((x) => 1 + depth(x)))
      active.delete(id)
      done.set(id, height)
      return height
    }
    // The longest path alone puts a childless aunt next to her niece.
    // Propagate a relative generation in both directions per connected family.
    // A grandparent may also be a guardian. Such a shortcut keeps a valid
    // ordering while allowing the guardian line to cross several generations.
    const adj = new Map([...children.keys()].map((i) => [i, []]))
    for (const [id, kids] of children) {
      depth(id)
      for (const child of kids) {
        adj.get(id).push([child, -1])
        adj.get(child).push([id, 1])
      }
    }
    const rank = new Map()
    for (const id of adj.keys()) {
      if (rank.has(id)) continue
      const relative = new Map([[id, 0]])
      let consistent = true,
        low = 0
      for (const [key, height] of relative) {
        for (const [relativeId, diff] of adj.get(key)) {
          const wanted = height + diff
          if (!relative.has(relativeId)) {
            relative.set(relativeId, wanted)
            low = Math.min(low, wanted)
          } else if (relative.get(relativeId) !== wanted) consistent = false
        }
      }
      for (const [key, height] of relative) rank.set(key, consistent ? height - low : depth(key))
    }
    const rows = []
    for (const n of d.nodes) (rows[rank.get(group.get(n.id))] ??= []).push(n)
    return rows.reverse()
  }
  function newEdge(rel, a, b) {
    if (rel === 'up' || rel === 'care') return { a: b, b: a, kind: rel === 'up' ? 'parent' : 'care' }
    return { a, b, kind: rel === 'down' ? 'parent' : rel === 'ward' ? 'care' : rel }
  }
  function connect(d, rel, a, b) {
    if (a === b || !Object.hasOwn(kinds, rel)) throw Error('請另選一位家人。')
    const edge = newEdge(rel, a, b)
    if (d.edges.some((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a)))
      throw Error('兩人已有連線。請在「關係線」中修改。')
    if (d.edges.length >= limit.edges) throw Error('連線已達上限，請先解除一條。')
    d.edges.push(edge)
    try {
      levels(d)
    } catch (e) {
      d.edges.pop()
      throw e
    }
  }
  function relationFrom(edge, id) {
    if (edge.kind === 'parent') return edge.a === id ? '子女' : '家長'
    if (edge.kind === 'care' && edge.a === id) return '我照顧的人'
    return kinds[edge.kind]
  }
  function metrics(d) {
    const { w, h } = page(d),
      rows = levels(d),
      maxN = Math.max(1, ...rows.map((r) => r.length))
    const gap = (h * 0.69) / Math.max(1, rows.length)
    const s = Math.min(
      Math.min(h * 0.182, gap / 1.59, (w * 0.8) / maxN / 1.38) * d.size,
      gap / 1.425,
      (w * 0.82) / maxN / 1.305,
    )
    return { w, h, rows, gap, s, r: s / 2 }
  }
  function box(d, o, m = metrics(d)) {
    if ('name' in o) return { hw: m.s * 0.642, hh: m.s * 0.696 }
    // Stamps stay on the sheet even when turned.
    const a = Math.abs((o.turn * Math.PI) / 180),
      side = ((Math.abs(Math.cos(a)) + Math.abs(Math.sin(a))) * o.width) / 2
    return { hw: side, hh: side }
  }
  function confine(d, n, m = metrics(d)) {
    const { hw, hh } = box(d, n, m)
    const person = 'name' in n
    n.x = clamp(n.x, hw + 6, m.w - hw - 6)
    n.y = clamp(n.y, hh + (person ? m.h * 0.125 : 5), m.h - hh - 5)
  }
  function arrange(d) {
    const m = metrics(d),
      { rows, s, w, h, gap } = m
    // Keep adjacent partners together. Sort each generation by the people
    // above it so unrelated branches are less likely to cross.
    const ties = (n, kind) =>
      d.edges
        .filter((e) => e.kind === kind && (e.a === n.id || e.b === n.id))
        .map((e) => (e.a === n.id ? e.b : e.a))
    const parents = (n) =>
      d.edges.filter((e) => e.b === n.id && ['parent', 'care'].includes(e.kind)).map((e) => find(d, e.a))
    const score = (n) => {
      const ps = parents(n)
      return ps.length ? ps.reduce((t, x) => t + x.x, 0) / ps.length : w / 2
    }
    rows.forEach((row, i) => {
      const groups = [],
        used = new Set()
      for (const a of row) {
        if (used.has(a)) continue
        const b = row.find((x) => x !== a && !used.has(x) && ties(a, 'mate').includes(x.id))
        const group = b ? [a, b] : [a]
        group.forEach((n) => used.add(n))
        groups.push(group.sort((u, v) => score(u) - score(v)))
      }
      const center = (g) => g.reduce((acc, n) => acc + score(n), 0) / g.length
      groups.sort((g, j) => center(g) - center(j))
      const ordered = groups.flat()
      const step = Math.min((w * 0.82) / row.length, s * 2.22)
      ordered.forEach((n, j) => {
        n.x = w / 2 + (j - (row.length - 1) * 0.5) * step
        n.y = rows.length === 1 ? h * 0.49 : h * 0.158 + (i + 0.5) * gap
        confine(d, n, m)
      })
    })
    d.manual = false
    return d
  }
  function freePlace(d, o, base) {
    const m = metrics(d)
    let pick,
      points = -Infinity
    const isPerson = 'name' in o
    const start = { x: base?.x || m.w * 0.5, y: base?.y || m.h * 0.5 }
    const items = [...d.nodes, ...d.stamps].filter((n) => n !== o)
    const test = (x, y) => {
      const p = { ...o, x, y }
      confine(d, p, m)
      const b = box(d, p, m)
      let score = -Math.hypot(p.x - start.x, p.y - start.y)
      for (const other of items) {
        const q = box(d, other, m)
        const overlapX = b.hw + q.hw - Math.abs(p.x - other.x),
          overlapY = b.hh + q.hh - Math.abs(p.y - other.y)
        if (overlapX > 0 && overlapY > 0) score -= (3000 + overlapX * overlapY) * ('name' in other ? 1 : 0.5)
      }
      if (score > points) {
        pick = p
        points = score
      }
    }
    test(start.x, start.y)
    for (let i = 1; i < 19; i++) for (let j = 1; j < 17; j++) test((m.w * i) / 19, (m.h * j) / 18)
    o.x = pick.x
    o.y = pick.y
    if (isPerson && points < -3000) arrange(d)
  }
  function addPerson(d, card, anchor, rel, also) {
    if (d.nodes.length >= limit.nodes) throw Error('畫紙上已有 32 位家人。')
    card.id = nextId(d)
    d.nodes.push(card)
    if (anchor) {
      connect(d, rel, anchor, card.id)
      if (also) connect(d, rel, also, card.id)
    }
    for (const n of d.nodes) if (n !== card) confine(d, n)
    if (d.manual && anchor) {
      const p = find(d, anchor),
        { s } = metrics(d)
      freePlace(d, card, {
        x: p.x + (rel === 'mate' || rel === 'sib' ? 1.65 * s : 0),
        y: p.y + (['up', 'care'].includes(rel) ? -1.9 : ['down', 'ward'].includes(rel) ? 1.9 : 0) * s,
      })
    } else if (d.manual) freePlace(d, card)
    else arrange(d)
    return card.id
  }
  function remove(d, id) {
    d.nodes = d.nodes.filter((n) => n.id !== id)
    d.edges = d.edges.filter((e) => e.a !== id && e.b !== id)
    d.stamps = d.stamps.filter((n) => n.id !== id)
    if (!d.manual) arrange(d)
    else d.nodes.forEach((n) => confine(d, n))
  }
  function resize(d, shape) {
    const { w, h } = page(d)
    if (shape === d.shape) return
    d.shape = shape
    const q = page(d)
    for (const n of [...d.nodes, ...d.stamps]) {
      n.x = (n.x / w) * q.w
      n.y = (n.y / h) * q.h
      confine(d, n)
    }
    // Each stroke retains its original paper coordinates for lossless rotation.
    if (!d.manual) arrange(d)
  }
  function sample(shape) {
    const d = empty(shape),
      { w, h } = page(d)
    d.message = '一家人，每天都有笑聲'
    d.nodes = [
      node(1, '我', 10, 0),
      node(2, '爸爸', 4, 3),
      node(3, '媽媽', 7, 2),
      node(4, '爺爺', 0, 1),
      node(5, '嫲嫲', 1, 2),
      node(6, '公公', 12, 3),
      node(7, '婆婆', 13, 4),
      node(8, '妹妹', 21, 5),
    ]
    for (const [a, b] of [
      [4, 2],
      [5, 2],
      [6, 3],
      [7, 3],
      [2, 1],
      [3, 1],
      [2, 8],
      [3, 8],
    ])
      connect(d, 'down', a, b)
    for (const [a, b] of [
      [2, 3],
      [4, 5],
      [6, 7],
    ])
      connect(d, 'mate', a, b)
    d.stamps = [
      [0, shape === 'tall' ? 0.155 : 0.22, 0.51, 138, -13],
      [13, shape === 'tall' ? 0.842 : 0.786, 0.508, 162, 9],
      [8, 0.13, 0.735, 126, -8],
      [3, 0.86, 0.727, 128, 7],
    ].map(([art, x, y, width, turn], j) => ({ id: 9 + j, art, x: x * w, y: y * h, width, turn }))
    return arrange(d)
  }
  return {
    limit,
    themes,
    tones,
    colors,
    labels,
    kinds,
    edges,
    clamp,
    clean,
    empty,
    copy,
    sample,
    node,
    find,
    nextId,
    page,
    confine,
    box,
    levels,
    metrics,
    connect,
    newEdge,
    relationFrom,
    addPerson,
    freePlace,
    remove,
    resize,
    arrange,
  }
})()

;
// Render the same page for editing, printing, and the finished image. Pictures
// are decoded locally. Only new pixel data, never original files or EXIF, leave
// the editor via a child's explicit download or share.
const FolkArt = (() => {
  const M = FolkModel
  const { clamp, tones, page, metrics, limit } = M
  const crops = [
    [24, 52, 290, 256],
    [326, 35, 285, 275],
    [623, 29, 293, 280],
    [926, 60, 291, 247],
    [20, 341, 298, 267],
    [318, 365, 318, 237],
    [644, 322, 249, 296],
    [931, 334, 300, 289],
    [29, 628, 292, 291],
    [320, 675, 303, 231],
    [625, 633, 305, 280],
    [929, 646, 297, 267],
    [21, 933, 295, 299],
    [316, 958, 310, 240],
    [639, 918, 260, 322],
    [909, 943, 332, 285],
  ]
  let portraits, harbour, atlas, ready
  const cache = new Map()
  const make = (w, h = w) => {
    const c = document.createElement('canvas')
    c.width = Math.round(w)
    c.height = Math.round(h)
    return c
  }
  async function decode(src) {
    const im = new Image()
    im.src = src
    try {
      await im.decode()
    } catch {
      throw Error('未能開啟圖片。請選擇 PNG、JPG 或 WebP 圖片。')
    }
    return im
  }
  async function start() {
    if (ready) return ready
    const fromCSS = (name) =>
      decode(
        process.env.NEXT_PUBLIC_BASE_PATH + '/work/resources/art/' + name + '.webp',
      )
    ready = Promise.all([loadPortraits(), fromCSS('harbour'), fromCSS('stickers')])
      .then((a) => {
        ;[portraits, harbour, atlas] = a
      })
      .catch((e) => {
        ready = null
        throw e
      })
    return ready
  }
  async function photo(file) {
    if (!file || file.size > limit.photo) throw Error('每張相片的大小上限為 24 MB，請先縮小圖片。')
    const a = new Uint8Array(await file.slice(0, 12).arrayBuffer())
    if (
      !(
        (a[0] === 137 && a[1] === 80 && a[2] === 78 && a[3] === 71) ||
        (a[0] === 255 && a[1] === 216 && a[2] === 255) ||
        (a[0] === 82 && a[1] === 73 && a[8] === 87 && a[9] === 69 && a[10] === 66 && a[11] === 80)
      )
    )
      throw Error('請選擇 PNG、JPG 或 WebP 圖片。')
    const url = URL.createObjectURL(file)
    try {
      const im = await decode(url)
      if (!im.naturalWidth || im.naturalWidth * im.naturalHeight > 64000000)
        throw Error('相片太大，請先縮小圖片。')
      return im
    } finally {
      URL.revokeObjectURL(url)
    }
  }
  function storeImage(source, side = 880, round = false) {
    const scale = Math.min(side / Math.max(source.width, source.height), 1)
    const c = make(Math.max(1, source.width * scale), Math.max(1, source.height * scale))
    const ctx = c.getContext('2d')
    ctx.imageSmoothingQuality = 'high'
    if (round) {
      ctx.beginPath()
      ctx.arc(c.width / 2, c.height / 2, Math.min(c.width, c.height) / 2, 0, Math.PI * 2)
      ctx.clip()
    }
    ctx.drawImage(source, 0, 0, c.width, c.height)
    const url = c.toDataURL('image/png')
    if (!url.startsWith('data:image/png;base64,')) throw Error('圖片未能儲存，請縮小圖片後再試。')
    cache.set(url, c)
    return url
  }
  function prune(used) {
    for (const url of cache.keys()) if (!used.has(url)) cache.delete(url)
  }
  function fit(ctx, src, x, y, side, srcBox) {
    if (!src) return
    const [sx, sy, w, h] = srcBox || [0, 0, src.width, src.height]
    const k = side / Math.max(w, h)
    ctx.drawImage(src, sx, sy, w, h, x - (w * k) / 2, y - (h * k) / 2, w * k, h * k)
  }
  function stamp(ctx, id, x, y, side, turn = 0) {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate((turn * Math.PI) / 180)
    if (typeof id === 'number') fit(ctx, atlas, 0, 0, side, crops[id])
    else fit(ctx, cache.get(id), 0, 0, side)
    ctx.restore()
  }
  function disc(c, x, y, r, color) {
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = color
    c.fill()
  }
  function faceArt(c, id, x, y, s) {
    c.save()
    c.beginPath()
    c.arc(x, y, s / 2, 0, Math.PI * 2)
    c.clip()
    c.fillStyle = '#fff8e7'
    c.fill()
    if (typeof id === 'string') fit(c, cache.get(id), x, y, s)
    else if (id >= 24) stamp(c, id - 20, x, y, s * 0.93)
    else cardPortrait(c, portraits, id, x, y, s, '#ffedd0')
    c.restore()
  }
  function word(c, t, x, y, w, px, color, weight = 800) {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = color
    c.font = weight + ' ' + px + 'px ' + fm
    const len = c.measureText(t).width
    if (len > w) c.font = weight + ' ' + Math.max(2, (px * w) / len) + 'px ' + fm
    c.fillText(t, x, y, w)
  }
  function stickerSamples(box) {
    for (const c of $$('canvas[data-stamp]', box))
      stamp(c.getContext('2d'), +c.dataset.stamp, c.width / 2, c.height / 2, c.width * 0.95)
  }
  function star(c, x, y, r, color) {
    c.save()
    c.translate(x, y)
    c.scale(r, r)
    const p = new Path2D('M0 -1 Q.11 -.1 1 0 Q.11 .1 0 1 Q-.1 .12 -1 0 Q-.15 -.14 0 -1Z')
    c.fillStyle = color
    c.fill(p)
    c.restore()
  }
  function heart(c, x, y, s) {
    c.save()
    c.translate(x, y)
    c.scale(s, s)
    c.fillStyle = '#ea7966'
    c.fill(new Path2D('M0 .86 Q-1 .1 -1 -.28 C-1 -1 -.25 -1 0 -.5 C.32 -1 1 -1 1 -.28 Q1 .1 0 .86Z'))
    c.restore()
  }
  function paper(c, d) {
    const { w, h } = page(d),
      unit = Math.min(w, h)
    if (d.theme === 'harbour') {
      const sw = harbour.width,
        sh = harbour.height
      if (d.shape === 'wide') c.drawImage(harbour, 0, 0, w, h)
      else {
        const cap = Math.round(sh * 0.26),
          dst = Math.round((cap * w) / sw)
        c.drawImage(harbour, 0, cap, sw, sh - cap * 2, 0, dst - 1, w, h - dst * 2 + 2)
        c.drawImage(harbour, 0, 0, sw, cap, 0, 0, w, dst)
        c.drawImage(harbour, 0, sh - cap, sw, cap, 0, h - dst, w, dst)
      }
    } else if (d.theme === 'grove') {
      const gr = c.createLinearGradient(0, 0, 0, h)
      gr.addColorStop(0, '#ebf7e3')
      gr.addColorStop(0.74, '#fffae8')
      gr.addColorStop(1, '#ddeebe')
      c.fillStyle = gr
      c.fillRect(0, 0, w, h)
      for (const [y, hue, x] of [
        [0.84, '#c0de95', 0.09],
        [0.88, '#91c392', 0.85],
        [0.92, '#569e7c', 0.2],
        [0.96, '#32866c', 0.72],
      ]) {
        c.beginPath()
        c.ellipse(x * w, (y + 0.23) * h, w * 0.81, 0.23 * h, 0, 0, Math.PI * 2)
        c.fillStyle = hue
        c.fill()
      }
      for (const sign of [-1, 1]) {
        c.save()
        c.translate(sign === 1 ? 0 : w, 0)
        c.scale(sign, 1)
        for (let i = 0; i < 6; i++) {
          const x = 0.28 * w * Math.cos(i * 0.321),
            y = 0.225 * unit * Math.sin(i * 0.321)
          disc(c, x - 24, y - 42, 67, '#a6cd86')
          disc(c, x - 37, y - 56, 56, i % 3 ? '#5aa880' : '#79ba77')
          disc(c, x - 10, y - 15, 12, i % 2 ? '#ffb84c' : '#f98167')
        }
        c.restore()
      }
      stamp(c, 10, w * 0.82, h * 0.905, unit * 0.139)
      stamp(c, 6, w * 0.118, h * 0.88, unit * 0.117, -7)
    } else if (d.theme === 'moon') {
      const gr = c.createLinearGradient(0, 0, w * 0.35, h)
      gr.addColorStop(0, '#203455')
      gr.addColorStop(0.58, '#305477')
      gr.addColorStop(1, '#387677')
      c.fillStyle = gr
      c.fillRect(0, 0, w, h)
      for (let i = 1; i < 155; i++) {
        let x = (((i * 137) % 157) / 157) * w,
          y = (((i * 73) % 223) / 223) * h
        if (y < 0.15 * h && x > 0.23 * w && x < 0.77 * w) continue
        if (i % 11 === 0) star(c, x, y, 15, '#ffd675')
        else disc(c, x, y, (i % 4) + 1, '#fff5c679')
      }
      disc(c, w * 0.118, h * 0.107, unit * 0.06, '#ffdc78')
      disc(c, w * 0.139, h * 0.087, unit * 0.052, '#233a5a')
      for (let i = 0; i < 12; i++) disc(c, Math.floor((w * i) / 10), h + (i % 3) * 21, w * 0.09, '#ecf4ed')
      stamp(c, 3, w * 0.84, h * 0.1, unit * 0.132, -4)
    } else {
      c.fillStyle = '#fff'
      c.fillRect(0, 0, w, h)
    }
    const dark = d.theme === 'moon',
      tall = d.shape === 'tall'
    const cy = h * (d.message?.length ? 0.065 : 0.079)
    const wide = w * (tall ? 0.61 : 0.51)
    const scale = unit * (tall ? 0.063 : 0.059)
    word(c, d.title, w * 0.5, cy, wide, scale, dark ? '#ffedb9' : '#235446', 880)
    const k = Math.min(wide * 0.5, Array.from(d.title).length * scale * 0.5) + unit * 0.039
    if (d.theme !== 'paper')
      for (const sign of [-1, 1]) {
        star(c, w * 0.5 + sign * k, cy + 1, unit * 0.017, '#efa833')
        star(c, w * 0.5 + sign * (k + unit * 0.024), cy - unit * 0.014, unit * 0.007, '#f8bd49')
      }
    if (d.message) word(c, d.message, w / 2, h * 0.116, w * 0.64, unit * 0.029, dark ? '#f2f5f3' : '#88563a', 650)
  }
  function paths(c, d, m) {
    const s = m.s,
      dark = d.theme === 'moon',
      jade = dark ? '#98dcb9' : '#43866b'
    const byId = (i) => d.nodes.find((n) => n.id === i)
    const line = (x, y, u, v, color, dash, straight = false) => {
      c.save()
      c.beginPath()
      c.moveTo(x, y)
      if (straight || Math.abs(u - x) < 1 || Math.abs(v - y) < 1) c.lineTo(u, v)
      else {
        const h = (y + v) * 0.5,
          r = Math.max(1, Math.min(Math.abs(u - x) * 0.4, Math.abs(v - y) * 0.22, s * 0.145))
        c.arcTo(x, h, u, h, r)
        c.arcTo(u, h, u, v, r)
        c.lineTo(u, v)
      }
      c.lineWidth = Math.max(2.7, s * 0.034)
      c.lineCap = 'round'
      c.lineJoin = 'round'
      if (dash) c.setLineDash([0.078 * s, 0.062 * s])
      c.strokeStyle = color
      c.stroke()
      c.restore()
    }
    const parentage = new Map()
    for (const e of d.edges) {
      const a = byId(e.a),
        b = byId(e.b)
      if (e.kind === 'parent') {
        if (!parentage.has(b)) parentage.set(b, [])
        parentage.get(b).push(a)
        continue
      }
      const pair = e.kind === 'mate',
        care = e.kind === 'care',
        sibs = e.kind === 'sib'
      const color = pair ? '#ec8d79' : care ? '#ab8dd8' : sibs ? '#5899be' : dark ? '#ffe198' : '#c89447'
      const y = a.y - s * 0.14,
        v = b.y - s * 0.14
      line(a.x, y, b.x, v, color, !pair, !care)
      if (pair && Math.hypot(a.x - b.x, y - v) > 1.22 * s) {
        const x = (a.x + b.x) / 2,
          h = (y + v) / 2
        disc(c, x, h, s * 0.102, '#fff8e8')
        heart(c, x, h, s * 0.066)
      }
    }
    for (const [child, parents] of parentage) {
      const [a, b] = parents
      const end = child.y - 0.6 * s
      const pair =
        parents.length === 2 &&
        Math.abs(a.y - b.y) < 0.18 * s &&
        Math.abs(a.x - b.x) > 1.12 * s &&
        d.edges.some((e) => e.kind === 'mate' && parents.includes(byId(e.a)) && parents.includes(byId(e.b)))
      if (
        pair &&
        end > a.y &&
        !d.nodes.some(
          (n) =>
            n !== a &&
            n !== b &&
            Math.abs(n.y - a.y) < 0.65 * s &&
            n.x > Math.min(a.x, b.x) &&
            n.x < Math.max(a.x, b.x),
        )
      ) {
        const x = (a.x + b.x) / 2,
          y = (a.y + b.y) / 2
        line(x, y - 0.05 * s, x, y + 0.62 * s, jade)
        line(x, y + 0.62 * s, child.x, end, jade)
      } else
        for (const p of parents) {
          if (end > p.y + 0.68 * s) {
            line(p.x, p.y, p.x, p.y + 0.59 * s, jade)
            line(p.x, p.y + 0.59 * s, child.x, end, jade)
          } else line(p.x, p.y - 0.14 * s, child.x, child.y - 0.14 * s, jade, false, true)
        }
    }
  }
  function person(c, n, m, privacy) {
    const s = m.s,
      x = n.x,
      y = n.y,
      cy = y - 0.138 * s
    c.save()
    c.shadowColor = '#70471135'
    c.shadowBlur = s * 0.067
    c.shadowOffsetY = s * 0.033
    disc(c, x, cy, s * 0.543, '#fffefa')
    c.restore()
    disc(c, x, cy, s * 0.514, tones[n.tint])
    if (privacy.art && typeof n.art === 'string') {
      disc(c, x, cy, s * 0.477, '#fff6e6')
      stamp(c, 0, x, cy, s * 0.59)
    } else faceArt(c, n.art, x, cy, s * 0.477 * 2)
    if (privacy.names) return
    const w = Math.min(1.26, Math.max(0.86, Array.from(n.name).length * 0.226 + 0.27)) * s
    const top = y + s * 0.276
    c.save()
    c.shadowOffsetY = s * 0.019
    c.shadowBlur = s * 0.029
    c.shadowColor = '#5a452339'
    c.fillStyle = '#fffefa'
    c.beginPath()
    c.roundRect(x - w / 2, top, w, 0.387 * s, s * 0.17)
    c.fill()
    c.restore()
    c.font = '800 ' + s * 0.24 + 'px ' + fm
    const glyphs = Array.from(n.name)
    if (glyphs.length > 5 && c.measureText(n.name).width > 1.62 * s) {
      const split = Math.ceil(glyphs.length / 2)
      for (const [i, part] of [glyphs.slice(0, split), glyphs.slice(split)].entries())
        word(c, part.join(''), x, top + (0.108 + i * 0.168) * s, w - 0.148 * s, s * 0.151, '#303c35')
    } else word(c, n.name, x, top + 0.197 * s, w - 0.124 * s, s * 0.24, '#303c35')
  }
  function stroke(c, o) {
    const pts = o.pts
    if (!pts.length) return
    c.save()
    if (o.erase) c.globalCompositeOperation = 'destination-out'
    c.strokeStyle = c.fillStyle = o.color
    c.lineWidth = o.width
    c.lineCap = 'round'
    c.lineJoin = 'round'
    if (pts.length === 1) disc(c, ...pts[0], o.width / 2, o.color)
    else {
      c.beginPath()
      c.moveTo(...pts[0])
      for (let j = 1; j < pts.length - 1; j++) {
        const [x, y] = pts[j],
          n = pts[j + 1]
        c.quadraticCurveTo(x, y, (n[0] + x) / 2, (n[1] + y) / 2)
      }
      c.lineTo(...pts.at(-1))
      c.stroke()
    }
    c.restore()
  }
  function paintLayer(canvas, d, scale = 1, layer = 'page', privacy = {}) {
    const m = metrics(d)
    if (canvas.width !== Math.round(m.w * scale) || canvas.height !== Math.round(m.h * scale)) {
      canvas.width = Math.round(m.w * scale)
      canvas.height = Math.round(m.h * scale)
    }
    const ctx = canvas.getContext('2d')
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.clearRect(0, 0, m.w, m.h)
    ctx.imageSmoothingQuality = 'high'
    if (layer === 'ink') {
      if (!privacy.art)
        for (const o of d.strokes) {
          if (!o.frame || o.frame === d.shape) {
            stroke(ctx, o)
            continue
          }
          const old = page({ shape: o.frame }),
            k = Math.min(m.w / old.w, m.h / old.h)
          ctx.save()
          ctx.translate(m.w / 2, m.h / 2)
          ctx.scale(k, k)
          ctx.translate(-old.w / 2, -old.h / 2)
          stroke(ctx, o)
          ctx.restore()
        }
    } else {
      paper(ctx, privacy.names ? { ...d, title: '我的家族樹', message: '' } : d)
      const stamps = (behind) => {
        for (const o of d.stamps)
          if (!!o.behind === behind && (!privacy.art || typeof o.art === 'number'))
            stamp(ctx, o.art, o.x, o.y, o.width, o.turn)
      }
      stamps(true)
      paths(ctx, d, m)
      for (const n of d.nodes) person(ctx, n, m, privacy)
      stamps(false)
    }
    return canvas
  }
  function exportPage(d, privacy = {}, scale = 2) {
    const canvas = paintLayer(make(1), d, scale, 'page', privacy)
    if (d.strokes.length && !privacy.art) {
      const ink = paintLayer(make(1), d, scale, 'ink', privacy)
      canvas.getContext('2d').drawImage(ink, 0, 0, page(d).w, page(d).h)
      ink.width = ink.height = 1
    }
    return canvas
  }
  return {
    make,
    start,
    photo,
    storeImage,
    cache,
    prune,
    decode,
    stamp,
    faceArt,
    stickerSamples,
    stroke,
    paintLayer,
    exportPage,
  }
})()

;
// Only an explicitly downloaded project can restore personal data. A draft
// never includes undo history, unused photos, input filenames, or the quiz.
const FolkFile = (() => {
  const M = FolkModel,
    A = FolkArt,
    { limit } = M
  const id = 'dd365-family'
  function check(v) {
    if (!v) throw Error('這份檔案不完整。請選擇由「我的家族樹」儲存的 .json 作品。')
  }
  const list = (x, max) => {
    check(Array.isArray(x) && x.length <= max)
    return x
  }
  const num = (x, min, max) => {
    check(Number.isFinite(x) && x >= min && x <= max)
    return x
  }
  const int = (x, min, max) => {
    check(Number.isInteger(x))
    return num(x, min, max)
  }
  const one = (x, options) => {
    check(options.includes(x))
    return x
  }
  const text = (x, n) => {
    check(typeof x === 'string')
    return M.clean(x, n)
  }
  const idNum = (x) => int(x, 1, 1e7)
  const shape = (x) => one(x, ['tall', 'wide'])
  function room(d) {
    const bytes = [...d.nodes, ...d.stamps].reduce(
      (a, o) => a + (typeof o.art === 'string' ? o.art.length : 0),
      0,
    )
    if (bytes > limit.project - 6 * 1024 * 1024) throw Error('作品已接近 64 MB，請先減少自訂圖片。')
  }
  function draft(d) {
    const b = new Blob([JSON.stringify({ format: id, page: d })], { type: 'application/json' })
    if (b.size > limit.project) throw Error('作品超過 64 MB，請減少自訂圖片。')
    return b
  }
  async function read(file) {
    if (file.size > limit.project) throw Error('請選擇小於 64 MB 的家族樹檔案。')
    let parsed
    try {
      parsed = JSON.parse(await file.text())
    } catch {
      check(false)
    }
    check(parsed?.format === id && parsed.page?.v === 1)
    const src = parsed.page
    const d = M.empty(shape(src.shape))
    d.title = text(src.title, 22) || '我的家族樹'
    d.message = text(src.message, 46)
    d.theme = one(src.theme, M.themes)
    d.size = num(src.size, 0.65, 1.35)
    d.manual = src.manual === true
    const ids = new Set(),
      normalized = new Map()
    async function art(a, isNode) {
      if (typeof a === 'number') return int(a, 0, isNode ? 27 : 15)
      check(
        typeof a === 'string' && a.length < 5500000 && /^data:image\/png;base64,[a-zA-Z0-9+/]+={0,2}$/.test(a),
      )
      if (normalized.has(a)) return normalized.get(a)
      const start = atob(a.slice(22, 54))
      check(start.slice(0, 8) === '\x89PNG\r\n\x1a\n' && start.slice(12, 16) === 'IHDR')
      const view = new DataView(Uint8Array.from(start, (s) => s.charCodeAt(0)).buffer)
      const max = isNode ? 512 : 880
      const w = int(view.getUint32(16), 1, max),
        h = int(view.getUint32(20), 1, max)
      check(!isNode || w === h)
      const im = await A.decode(a)
      check(im.width === w && im.height === h)
      const value = A.storeImage(im, max, isNode)
      normalized.set(a, value)
      return value
    }
    const { w, h } = M.page(d)
    for (const type of ['nodes', 'stamps']) {
      for (const o of list(src[type], limit[type])) {
        const id = idNum(o?.id)
        check(!ids.has(id))
        ids.add(id)
        const node = type === 'nodes'
        const item = { id, x: num(o.x, 0, w), y: num(o.y, 0, h), art: await art(o.art, node) }
        if (node) {
          item.name = text(o.name, 12)
          check(item.name)
          item.tint = int(o.tint, 0, 5)
        } else {
          item.width = num(o.width, 48, 510)
          item.turn = num(o.turn, -180, 180)
          if (o.behind === true) item.behind = true
        }
        d[type].push(item)
      }
    }
    for (const e of list(src.edges, limit.edges)) {
      const kind = one(e?.kind, M.edges)
      M.connect(d, kind === 'parent' ? 'down' : kind === 'care' ? 'ward' : kind, idNum(e.a), idNum(e.b))
    }
    let count = 0
    for (const s of list(src.strokes, limit.strokes)) {
      const frame = shape(s?.frame || d.shape)
      const { w: fw, h: fh } = M.page({ shape: frame })
      const pts = list(s.pts, limit.points - count).map((p) => [num(p[0], 0, fw), num(p[1], 0, fh)])
      check(pts.length)
      count += pts.length
      d.strokes.push({
        frame,
        width: num(s.width, 1, 128),
        color: one(s.color, M.colors),
        erase: s.erase === true,
        pts,
      })
    }
    const m = M.metrics(d)
    for (const obj of [...d.nodes, ...d.stamps]) M.confine(d, obj, m)
    room(d)
    return d
  }
  return { draft, read, room }
})()

const FolkTools = (() => {
  const M = FolkModel
  const clrNames = ['炭黑', '朱紅', '橙色', '黃色', '綠色', '藍色', '紫色', '粉紅', '啡色', '白色']
  const tintNames = ['金黃', '薄荷綠', '珊瑚紅', '天藍', '淡紫', '粉紅']
  const icon = (id, title, svg, attr = '', size = 20, cl = '') =>
    btn(id, ic(svg, size), 'title="' + esc(title) + '" aria-label="' + esc(title) + '" ' + attr, 'fs-icon ' + cl)
  const fileInput = (id, label, svg, accept, cl = '') =>
    `<label class="fs-upload ${cl}">${ic(svg)}${label}<input id="${id}" type="file" accept="${accept}" aria-label="${label}"></label>`
  const imageAccept = 'image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp'
  const pressed = (v) => 'aria-pressed="' + v + '"'
  function swatches(pen, tints = false) {
    const colors = tints ? M.tones : M.colors,
      labels = tints ? tintNames : clrNames
    return colors
      .map((h, i) =>
        btn(
          (tints ? 'ftint ' : 'fcolour ') + i,
          `<span style="background:${h}">${ic('Check', 15)}</span>`,
          pressed(tints ? pen === i : !pen.erase && pen.color === h) +
            ' title="' +
            labels[i] +
            '" aria-label="' +
            labels[i] +
            '"',
          'fs-swatch',
        ),
      )
      .join('')
  }
  function brush(pen, face = false) {
    return `<div class="fs-brush"><div class="fs-colors">${swatches(pen)}</div><div class="fs-width">${[0, 1, 2].map((i) => btn('fwidth ' + i, `<i style="width:${8 + i * 6}px"></i>`, pressed(pen.index === i) + ' aria-label="' + ['幼筆', '中筆', '粗筆'][i] + '"')).join('')}${icon('ferase', '擦膠', 'Eraser', pressed(pen.erase))}${face ? icon('fundo', '復原', 'Undo2') + icon('fredo', '重做', 'Redo2') : ''}</div></div>`
  }
  function bindBrush(el, pen, onUpdate = () => {}) {
    const update = () => {
      $$('[data-key^="fcolour "]', el).forEach((b, i) =>
        b.setAttribute('aria-pressed', !pen.erase && pen.color === M.colors[i]),
      )
      $$('[data-key^="fwidth "]', el).forEach((b, i) => b.setAttribute('aria-pressed', pen.index === i))
      $('[data-key=ferase]', el).setAttribute('aria-pressed', pen.erase)
      onUpdate()
    }
    onKey(
      {
        fcolour: (i) => {
          pen.erase = false
          pen.color = M.colors[i]
          update()
        },
        fwidth: (i) => {
          pen.index = +i
          update()
        },
        ferase: () => {
          pen.erase = !pen.erase
          update()
        },
      },
      el,
    )
  }
  function at(e, el, width, height) {
    const r = el.getBoundingClientRect()
    return [
      M.clamp(Math.round((((e.clientX - r.left) * width) / r.width) * 10) / 10, 0, width),
      M.clamp(Math.round((((e.clientY - r.top) * height) / r.height) * 10) / 10, 0, height),
    ]
  }
  function makeStroke(pen, pt, frame) {
    return {
      frame,
      color: pen.color,
      width: (frame === 'face' ? [5, 13, 29] : [5, 12, 25])[pen.index] * (pen.erase ? 2.3 : 1),
      erase: pen.erase,
      pts: [pt],
    }
  }
  function extend(s, point) {
    const last = s.pts.at(-1)
    if (Math.hypot(point[0] - last[0], point[1] - last[1]) < 1.15) return
    s.pts.push(point)
  }
  return { icon, fileInput, imageAccept, pressed, swatches, brush, bindBrush, at, makeStroke, extend }
})()

;
// A face has an independent mini canvas. All editing is provisional until
// the child taps Done. The poster keeps only the visible circular crop.
const FolkMember = (() => {
  const M = FolkModel,
    A = FolkArt,
    T = FolkTools
  function options(rel) {
    return Object.entries(M.kinds)
      .map(([key, label]) => `<option value="${key}" ${key === rel ? 'selected' : ''}>${label}</option>`)
      .join('')
  }
  function launch(d, { item, anchor, self = false, done, onClose }) {
    const edit = !!item
    let subject = anchor ? M.find(d, anchor) : null
    let base = item?.art ?? (self ? 10 : subject ? 4 : 9)
    let tint = item?.tint ?? d.nodes.length % 6
    let strokes = [],
      source = null,
      turn = 0,
      cx = 0,
      cy = 0,
      zoom = 1,
      mode = '',
      busy = false
    const pen = { color: M.colors[0], index: 1, erase: false }
    const history = [],
      future = []
    let active = null,
      ink,
      paint,
      canvas,
      loadSeq = 0
    const initialName = item?.name ?? (self ? '我' : '')
    const title = edit
      ? '編輯人物'
      : self
        ? '畫出你自己'
        : subject
          ? '加一位家人'
          : d.nodes.length
            ? '新人物'
            : '第一位家人'
    const avatars = [
      10, 9, 22, 21, 11, 20, 23, 19, 4, 7, 3, 2, 6, 5, 8, 16, 17, 18, 0, 1, 12, 13, 14, 15, 24, 25, 26, 27,
    ]
    const dialog = pop(
      title,
      `<div class="fs-mem">
     <div class="fs-fields">
       ${subject ? `<div class="fs-relative"><span>這是</span><select id="fs-anchor" aria-label="從哪位家人開始">${d.nodes.map((n) => `<option value="${n.id}" ${n === subject ? 'selected' : ''}>${esc(n.name)}</option>`).join('')}</select><span>的</span><select id="fs-rel" aria-label="新人物的關係">${options('up')}</select></div><div id="fs-both"></div>` : ''}
       <label for="fs-name">${self ? '你想用甚麼稱呼？' : '你怎樣稱呼這位家人？'}</label><input type="text" id="fs-name" aria-label="稱呼或暱稱" maxlength="12" autocomplete="off" value="${esc(initialName)}" placeholder="${self ? '我的暱稱' : '例如婆婆、小米'}">
       <div id="fs-suggest" class="fs-suggest"></div>
     </div>
     <div class="fs-portrait">
       <div class="fs-crop"><canvas width="512" height="512" id="fs-face" aria-label="頭像預覽，選「自己畫」即可繪畫"></canvas><canvas width="512" height="512" id="fs-face-ink"></canvas></div>
       <div class="fs-tints" aria-label="頭像邊框顏色">${T.swatches(tint, true)}</div>
     </div>
     <div class="fs-face-select">
       <div class="fs-tabs">${[
         ['pick', 'Smile', '選頭像'],
         ['pic', 'ImagePlus', '用相片'],
         ['draw', 'Brush', '自己畫'],
       ]
         .map(([id, icon, label]) => btn('fmTab ' + id, ic(icon, 17) + label, T.pressed(false)))
         .join('')}</div>
       <div data-fmode="pick" class="fs-avatars">${avatars.map((i) => btn('fmFace ' + i, `<canvas data-portrait="${i}" width="112" height="112"></canvas>`, T.pressed(base === i) + ' aria-label="插畫頭像 ' + (i + 1) + '"')).join('')}</div>
       <div data-fmode="pic" hidden>
         ${T.fileInput('fs-image', '選擇相片或畫作', 'ImagePlus', T.imageAccept, 'fs-light')}
         <div class="fs-pic-edit" hidden>
          <div class="fs-scale">${ic('ZoomOut', 18)}<input type="range" min="0.35" max="4.5" step=".01" value="1" aria-label="縮放相片" id="fs-photo-zoom">${ic('ZoomIn', 18)}
          ${T.icon('fmTurn', '更換相片', 'RotateCw')}${T.icon('fmFit', '重設相片位置', 'Scan')}</div>
          <p>拖動相片對準圓框，用滑桿放大或縮小。</p>
         </div>
         <p class="fs-micro">PNG、JPG 或 WebP，最多 24 MB。圖片只在這部裝置上處理。</p>
       </div>
       <div data-fmode="draw" hidden>${T.brush(pen, true)}<div class="fs-mini-row">
         ${btn('fmBlank', ic('Square', 16) + '白紙重畫') + btn('fmOverlay', ic('Images', 16) + '在頭像上繪畫')}
       </div></div>
     </div>
   </div>
   <p class="fs-error" role="alert"></p>
   <div class="fs-foot"><small>可以用暱稱。使用相片前，請先徵得相中人的同意。</small>${btn('fmDone', ic('Check', 19) + (edit ? '完成修改' : self ? '開始創作' : '加到樹上'), '', 'fs-primary')}</div>`,
      'fs-dialog fs-member',
    )
    dialog.addEventListener('close', () => {
      loadSeq++
      onClose?.()
    })
    const name = $('#fs-name', dialog),
      rel = $('#fs-rel', dialog),
      range = $('#fs-photo-zoom', dialog)
    const err = (t) => {
      const marker = $('.fs-error', dialog)
      marker.textContent = t
      if (t) marker.scrollIntoView({ block: 'nearest' })
    }
    canvas = $('#fs-face', dialog)
    ink = $('#fs-face-ink', dialog)
    paint = canvas.getContext('2d')
    let origin = base,
      custom = edit
    const related = (kind) =>
      subject
        ? d.edges
            .filter((e) => e.kind === kind && (e.a === subject.id || e.b === subject.id))
            .map((e) => (e.a === subject.id ? e.b : e.a))
        : []
    function suggest() {
      const parents = subject
        ? d.edges.filter((e) => e.kind === 'parent' && e.b === subject.id).map((e) => e.a)
        : []
      const kind = rel?.value
      const examples = self
        ? ['我', '小晴', '阿樂']
        : {
            up: ['媽媽', '爸爸', '媽咪', '爹哋', '婆婆', '公公'],
            down: ['哥哥', '家姐', '細佬', '妹妹', '我'],
            sib: ['哥哥', '家姐', '細佬', '妹妹'],
            mate: ['爸爸', '媽媽', '爺爺', '嫲嫲'],
            care: ['姨姨', '婆婆', '叔叔'],
            ward: ['妹妹', '細佬', '我'],
            other: ['姑媽', '舅父', '阿姨', '貓貓', '狗仔'],
          }[kind] || ['我', '爸爸', '媽媽', '婆婆', '家人']
      $('#fs-suggest', dialog).innerHTML = examples.map((s) => btn('fmNick ' + s, s)).join('')
      if (!rel) return
      const also = $('#fs-both', dialog)
      const can = kind === 'up' ? parents : kind === 'down' ? related('mate') : kind === 'sib' ? parents : []
      also.innerHTML = can
        .map((id) => {
          const label = esc(M.find(d, id).name)
          const msg = kind === 'up' ? '與' + label + '是伴侶' : label + '也是這位孩子的家長'
          return `<label class="fs-tick"><input type="checkbox" value="${id}">${msg}</label>`
        })
        .join('')
    }
    $('#fs-anchor', dialog)?.addEventListener('change', (e) => {
      subject = M.find(d, +e.currentTarget.value)
      suggest()
    })
    rel?.addEventListener('change', suggest)
    suggest()
    function keep() {
      history.push({ base, strokes: [...strokes], source, turn, cx, cy, zoom, origin })
      if (history.length > 60) history.shift()
      future.length = 0
    }
    function travel(from, to) {
      if (!from.length) return
      to.push({ base, strokes: [...strokes], source, turn, cx, cy, zoom, origin })
      ;({ base, strokes, source, turn, cx, cy, zoom, origin } = from.pop())
      if (source) range.value = zoom
      draw()
    }
    function draw() {
      paint.clearRect(0, 0, 512, 512)
      if (source) {
        paint.save()
        paint.translate(256 + cx, 256 + cy)
        paint.rotate((turn * Math.PI) / 2)
        const k = (512 / Math.min(source.width, source.height)) * zoom
        paint.imageSmoothingQuality = 'high'
        paint.drawImage(
          source,
          (-source.width * k) / 2,
          (-source.height * k) / 2,
          source.width * k,
          source.height * k,
        )
        paint.restore()
      } else if (base !== null) A.faceArt(paint, base, 256, 256, 512)
      refreshInk()
      $('.fs-crop', dialog).style.setProperty('--ring', M.tones[tint])
      $('[data-key=fmOverlay]', dialog).disabled = base !== null || source !== null || origin === null
      $('.fs-pic-edit', dialog).hidden = !source
      for (const el of $$('[data-portrait]', dialog))
        el.parentElement.setAttribute('aria-pressed', !source && +el.dataset.portrait === base)
    }
    function refreshInk() {
      const c = ink.getContext('2d')
      c.clearRect(0, 0, 512, 512)
      for (const s of strokes) A.stroke(c, s)
      if (active?.s) A.stroke(c, active.s)
      $('[data-key=fundo]', dialog).disabled = !history.length
      $('[data-key=fredo]', dialog).disabled = !future.length
    }
    function show(v) {
      for (const b of $$('[data-key^="fmTab "]', dialog))
        b.setAttribute('aria-pressed', b.dataset.key === 'fmTab ' + v)
      for (const el of $$('[data-fmode]', dialog)) el.hidden = el.dataset.fmode !== v
      if (v === 'pick' && base === null && !source && !strokes.length && origin !== null) base = origin
      if (
        v === 'draw' &&
        !source &&
        mode === 'pick' &&
        !strokes.length &&
        typeof base === 'number' &&
        !edit &&
        history.length === 0
      ) {
        keep()
        origin = base
        base = null
      }
      mode = v
      $('.fs-crop', dialog).dataset.mode = v
      draw()
    }
    for (const cv of $$('[data-portrait]', dialog))
      A.faceArt(cv.getContext('2d'), +cv.dataset.portrait, 56, 56, 112)
    T.bindBrush($('.fs-brush', dialog), pen)
    function position() {
      const f = (256 * zoom) / Math.min(source.width, source.height)
      const w = (turn % 2 ? source.height : source.width) * f,
        h = (turn % 2 ? source.width : source.height) * f
      cx = M.clamp(cx, -Math.max(w, 256), Math.max(w, 256))
      cy = M.clamp(cy, -Math.max(h, 256), Math.max(h, 256))
    }
    function reset() {
      cx = cy = turn = 0
      zoom = 1
      range.value = zoom
      draw()
    }
    const doneBtn = $('[data-key=fmDone]', dialog)
    $('#fs-image', dialog).addEventListener('change', async (ev) => {
      const input = ev.currentTarget,
        file = input.files?.[0]
      if (!file) return
      input.value = ''
      const token = ++loadSeq
      busy = doneBtn.disabled = true
      err('')
      try {
        const im = await A.photo(file)
        if (token !== loadSeq || !dialog.open) return
        // Cap the working bitmap independently of the exported 512 px crop.
        const scale = Math.min(2160 / Math.max(im.width, im.height), 1)
        const scaled = A.make(Math.max(1, im.width * scale), Math.max(1, im.height * scale))
        scaled.getContext('2d').drawImage(im, 0, 0, scaled.width, scaled.height)
        custom = true
        keep()
        source = scaled
        base = null
        origin = null
        strokes = []
        reset()
        show('pic')
        // Don't keep a collection of decoded originals alive during editing.
        history.splice(0, history.length - 1)
      } catch (e) {
        err(e.message)
      } finally {
        if (token === loadSeq) busy = doneBtn.disabled = false
      }
    })
    range.addEventListener('input', () => {
      if (source) {
        zoom = +range.value
        position()
        draw()
      }
    })
    ink.addEventListener('pointerdown', (e) => {
      if (active || e.button !== 0 || mode === 'pick' || (mode === 'pic' && !source)) return
      e.preventDefault()
      ink.setPointerCapture(e.pointerId)
      const pt = T.at(e, ink, 512, 512)
      active = { id: e.pointerId, start: pt, cx, cy }
      if (mode === 'draw') {
        custom = true
        active.s = T.makeStroke(pen, pt, 'face')
        refreshInk()
      }
    })
    ink.addEventListener('pointermove', (e) => {
      if (e.pointerId !== active?.id) return
      const pt = T.at(e, ink, 512, 512)
      if (active.s) {
        if (active.s.pts.length < 7000) T.extend(active.s, pt)
        refreshInk()
      } else {
        cx = active.cx + pt[0] - active.start[0]
        cy = active.cy + pt[1] - active.start[1]
        position()
        draw()
      }
    })
    function finish(e) {
      if (e.pointerId !== active?.id) return
      if (active.s) {
        keep()
        strokes.push(active.s)
        if (strokes.length > 450) {
          base = flatten()
          source = null
          strokes = []
          origin = base
        }
      }
      active = null
      draw()
    }
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) ink.addEventListener(type, finish)
    function flatten() {
      if (!source && base !== null && !strokes.length) return base
      const cv = A.make(512),
        ctx = cv.getContext('2d')
      ctx.fillStyle = '#fffaf1'
      ctx.fillRect(0, 0, 512, 512)
      ctx.drawImage(canvas, 0, 0)
      ctx.drawImage(ink, 0, 0)
      return A.storeImage(cv, 512, true)
    }
    function submit() {
      if (busy) return
      const nick = M.clean(name.value, 12)
      if (!nick) {
        err('請輸入暱稱，或選擇一個稱呼。')
        name.focus()
        return
      }
      try {
        if (base === null && !source && !strokes.some((s) => !s.erase)) {
          err('請在白紙上畫出頭像，或按「選頭像」挑選插畫。')
          return
        }
        const art = flatten()
        const also = $$('#fs-both input:checked', dialog).map((el) => +el.value)
        done({ name: nick, art, tint }, rel?.value, also, subject?.id)
        dialog.close()
      } catch (e) {
        err(e.message)
      }
    }
    name.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.isComposing) submit()
    })
    onKey(
      {
        fmNick: (s) => {
          name.value = s
          err('')
          const suggestion = {
            我: 10,
            小晴: 9,
            阿樂: 10,
            媽媽: 7,
            媽咪: 7,
            爸爸: 4,
            爹哋: 4,
            爺爺: 0,
            嫲嫲: 1,
            婆婆: 13,
            公公: 12,
            哥哥: 20,
            家姐: 23,
            細佬: 22,
            妹妹: 21,
            姨姨: 5,
            阿姨: 5,
            叔叔: 6,
            姑媽: 2,
            舅父: 8,
            貓貓: 24,
            狗仔: 25,
          }
          if (!custom && !source && mode === 'pick' && !strokes.length && Object.hasOwn(suggestion, s)) {
            base = origin = suggestion[s]
            draw()
          }
        },
        fmTab: (v) => show(v),
        fmFace: (i) => {
          custom = true
          keep()
          source = null
          base = +i
          origin = base
          strokes = []
          draw()
        },
        ftint: (i) => {
          tint = +i
          $$('.fs-tints button', dialog).forEach((b, j) => b.setAttribute('aria-pressed', j === tint))
          draw()
        },
        fmTurn: () => {
          if (source) {
            turn = (turn + 1) % 4
            ;[cx, cy] = [-cy, cx]
            position()
            draw()
          }
        },
        fmFit: reset,
        fmBlank: () => {
          keep()
          source = null
          base = null
          strokes = []
          draw()
        },
        fmOverlay: () => {
          keep()
          base = origin
          source = null
          draw()
        },
        fundo: () => travel(history, future),
        fredo: () => travel(future, history),
        fmDone: submit,
      },
      dialog,
    )
    show('pick')
  }
  return { launch, options }
})()

;
const FolkSheets = (() => {
  const M = FolkModel,
    A = FolkArt,
    T = FolkTools
  const privacy = { names: false, art: false }
  const small = (id, svg, txt, cl = 'fs-light', attr = '') => btn(id, ic(svg, 19) + txt, attr, cl)
  function message(d, t) {
    $('.fs-error', d).textContent = t
  }
  function confirmAction(title, detail, accept, go, save) {
    const sheet = pop(
      title,
      `<p>${esc(detail)}</p><div class="fs-confirm">${save ? small('fkeep', 'Save', '先儲存作品檔') : ''}${small('close', 'ArrowLeft', '返回') + small('freplace', 'Check', accept, 'fs-danger')}</div>`,
      'fs-dialog fs-confirm-dialog',
    )
    onKey(
      {
        fkeep: () => {
          save()
          sheet.close()
        },
        freplace: () => {
          sheet.close()
          go()
        },
      },
      sheet,
    )
  }
  function poster(d, commit) {
    const t = pop(
      '設計畫紙',
      `<div class="fs-form">
   <label>作品名稱<input id="fs-title" maxlength="22" value="${esc(d.title)}" autocomplete="off"></label>
   <label>想對家人說的一句話<input id="fs-msg" maxlength="46" value="${esc(d.message)}" autocomplete="off" placeholder="例如「謝謝你們陪我長大！」"></label>
   <div class="fs-paper-options">${['維港', '森林', '星夜', '白紙'].map((s, i) => btn('fpTheme ' + M.themes[i], `<canvas width="240" height="180"></canvas><span>${s}</span>`, T.pressed(d.theme === M.themes[i]))).join('')}</div>
   <div class="fs-shapes">${[
     ['tall', '直向 4:5'],
     ['wide', '橫向 4:3'],
   ]
     .map(([id, label]) => btn('fpShape ' + id, '<i></i>' + label, T.pressed(d.shape === id)))
     .join('')}</div>
   <label class="fs-scale">人物大小<input type="range" aria-label="人物大小" min=".65" max="1.12" step=".01" value="${d.size}" id="fs-person-size"><output>${Math.round(d.size * 100)}%</output></label>
   <div class="fs-foot"><small>轉換方向時會保留原有畫作的比例。</small>${small('fpOk', 'Check', '換畫紙', 'fs-primary')}</div></div>`,
      'fs-dialog fs-paper',
    )
    let next = d.theme,
      shape = d.shape
    const input = $('#fs-person-size', t)
    input.addEventListener('input', () => {
      $('output', t).textContent = Math.round(input.value * 100) + '%'
    })
    for (const [i, cv] of $$('.fs-paper-options canvas', t).entries()) {
      const fresh = M.empty('wide')
      fresh.theme = M.themes[i]
      fresh.title = ''
      A.paintLayer(cv, fresh, 1 / 6)
    }
    const mark = (id, v) =>
      $$('[data-key^="' + id + ' "]', t).forEach((b) =>
        b.setAttribute('aria-pressed', b.dataset.key === id + ' ' + v),
      )
    onKey(
      {
        fpTheme: (v) => {
          next = v
          mark('fpTheme', v)
        },
        fpShape: (v) => {
          shape = v
          mark('fpShape', v)
        },
        fpOk: () => {
          const q = M.copy(d)
          q.theme = next
          q.title = M.clean($('#fs-title', t).value, 22) || '我的家族樹'
          q.message = M.clean($('#fs-msg', t).value, 46)
          q.size = +input.value
          M.resize(q, shape)
          if (q.manual) q.nodes.forEach((n) => M.confine(q, n))
          else M.arrange(q)
          t.close()
          commit(q)
        },
      },
      t,
    )
  }
  function relations(d, node, commit) {
    // Stage all removals/additions in a separate copy so close really cancels.
    const q = M.copy(d)
    const id = node.id
    const t = pop(
      '連起家人',
      `<p class="fs-caption">選擇與 <b>${esc(node.name)}</b> 有關係的家人。連線會隨人物移動。</p>
     <div id="fs-bonds"></div><div class="fs-bond-new"></div>
     <p role="alert" class="fs-error"></p>
     <div class="fs-foot"><small>更改連線不會刪除人物。</small>${small('fbDone', 'Check', '完成', 'fs-primary')}</div>`,
      'fs-dialog fs-links',
    )
    const bond = (id, kind) => `<span class="fs-line-preview ${kind}"></span><b>${esc(M.find(q, id).name)}</b>`
    function update() {
      const others = new Set([id])
      const lines = q.edges
        .map((edge, j) => {
          if (edge.a !== id && edge.b !== id) return ''
          const who = edge.a === id ? edge.b : edge.a
          others.add(who)
          const label = M.relationFrom(edge, id)
          return `<div class="fs-bond">${bond(who, edge.kind)} <span>${label === '我照顧的人' ? '受照顧的人' : label}</span>${T.icon('fbCut ' + j, '解除與' + M.find(q, who).name + '的連線', 'Unlink')}</div>`
        })
        .join('')
      $('#fs-bonds', t).innerHTML = lines || '<p class="fs-caption">未有連線。</p>'
      const available = q.nodes.filter((n) => !others.has(n.id))
      $('.fs-bond-new', t).innerHTML = available.length
        ? `<div class="fs-pair"><select id="fs-to" aria-label="另一位家人">${available.map((n) => `<option value="${n.id}">${esc(n.name)}</option>`).join('')}</select><span>是 ${esc(node.name)} 的</span><select id="fs-kind" aria-label="關係">${FolkMember.options('up')}</select></div>${small('fbAdd', 'Link2', '加連線', 'fs-light')}`
        : '<p class="fs-caption">你可以返回畫紙加入家人，或先解除一條連線，再更改關係。</p>'
      message(t, '')
    }
    update()
    onKey(
      {
        fbCut: (i) => {
          q.edges.splice(+i, 1)
          update()
        },
        fbAdd: () => {
          try {
            M.connect(q, $('#fs-kind', t).value, id, +$('#fs-to', t).value)
            update()
          } catch (e) {
            message(t, e.message)
          }
        },
        fbDone: () => {
          if (!q.manual) M.arrange(q)
          else q.nodes.forEach((n) => M.confine(q, n))
          t.close()
          if (JSON.stringify(q.edges) !== JSON.stringify(d.edges)) commit(q)
        },
      },
      t,
    )
  }
  // Drawing on the desk is fixed ink. A handmade stamp can be picked up,
  // moved, turned, duplicated and layered like an uploaded transparent PNG.
  function sketch(add) {
    const pen = { color: M.colors[1], index: 1, erase: false }
    const t = pop(
      '自己畫貼紙',
      `<div class="fs-doodle-body"><canvas id="fs-doodle" width="680" height="680" aria-label="手繪貼紙，淺色方格會變成透明背景"></canvas><div>${T.brush(pen, true)}<p class="fs-caption">淺色方格會變成透明背景。畫好後可以移動、旋轉或複製貼紙。</p></div></div>
     <p class="fs-error" role="alert"></p>
     <div class="fs-foot">${small('fsBlankDoodle', 'Trash2', '清空', 'fs-text')}${small('fsMakeDoodle', 'Check', '貼上畫紙', 'fs-primary')}</div>`,
      'fs-dialog fs-sketch',
    )
    const cv = $('#fs-doodle', t),
      c = cv.getContext('2d', { willReadFrequently: true })
    const history = [],
      redo = []
    let active = null,
      selected = null
    const undoBtn = $('[data-key=fundo]', t),
      redoBtn = $('[data-key=fredo]', t),
      ok = $('[data-key=fsMakeDoodle]', t)
    T.bindBrush($('.fs-brush', t), pen)
    function draw() {
      c.clearRect(0, 0, 680, 680)
      for (const s of history)
        if (s === null) c.clearRect(0, 0, 680, 680)
        else A.stroke(c, s)
      if (active) A.stroke(c, active)
      undoBtn.disabled = !history.length
      redoBtn.disabled = !redo.length
      ok.disabled = !history.length || !history.at(-1)
    }
    cv.addEventListener('pointerdown', (e) => {
      if (active || e.button !== 0) return
      if (history.length >= M.limit.strokes) {
        message(t, '筆跡太多，可先按「復原」。')
        return
      }
      e.preventDefault()
      cv.setPointerCapture(e.pointerId)
      selected = e.pointerId
      active = T.makeStroke(pen, T.at(e, cv, 680, 680), 'face')
      active.width *= 1.4
      message(t, '')
      draw()
    })
    cv.addEventListener('pointermove', (e) => {
      if (!active || e.pointerId !== selected) return
      if (active.pts.length <= 5000) T.extend(active, T.at(e, cv, 680, 680))
      draw()
    })
    function finishLine(e) {
      if (!active || e.pointerId !== selected) return
      history.push(active)
      redo.length = 0
      active = null
      draw()
    }
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) cv.addEventListener(type, finishLine)
    function make() {
      let left = 680,
        top = 680,
        right = -1,
        bottom = -1
      const pix = c.getImageData(0, 0, 680, 680).data
      for (let i = 3; i < pix.length; i += 4) {
        if (!pix[i]) continue
        const j = i >> 2,
          x = j % 680,
          y = Math.floor(j / 680)
        left = Math.min(left, x)
        right = Math.max(right, x)
        top = Math.min(top, y)
        bottom = Math.max(bottom, y)
      }
      if (right < left) {
        message(t, '請先畫一個你喜歡的圖案。')
        return
      }
      const w = right - left + 1,
        h = bottom - top + 1
      const crop = A.make(w + 24, h + 24),
        g = crop.getContext('2d')
      // Die-cut edge follows the child's actual line, even for hollow shapes.
      for (let i = 0; i < 28; i++) {
        const angle = (i * Math.PI) / 14
        g.drawImage(cv, 12 - left + Math.cos(angle) * 7, 12 - top + Math.sin(angle) * 7)
      }
      g.globalCompositeOperation = 'source-in'
      g.fillStyle = '#fffefa'
      g.fillRect(0, 0, crop.width, crop.height)
      g.globalCompositeOperation = 'source-over'
      g.drawImage(cv, 12 - left, 12 - top)
      try {
        add(A.storeImage(crop))
        t.close()
      } catch (e) {
        message(t, e.message)
      }
    }
    onKey(
      {
        fundo: () => {
          if (history.length) redo.push(history.pop())
          draw()
        },
        fredo: () => {
          if (redo.length) history.push(redo.pop())
          draw()
        },
        fsBlankDoodle: () => {
          if (history.length && history.at(-1)) history.push(null)
          redo.length = 0
          draw()
        },
        fsMakeDoodle: make,
      },
      t,
    )
    draw()
  }
  function stickers(add) {
    const sheet = pop(
      '想貼上甚麼？',
      `<div class="fs-stamp-grid">${M.labels.map((name, j) => btn('fstamp ' + j, `<canvas data-stamp="${j}" width="180" height="180"></canvas>`, 'title="' + name + '" aria-label="' + name + '"')).join('')}</div>
     <div class="fs-new-stamp">${small('fMakeStamp', 'Brush', '自己畫貼紙', 'fs-primary')}${T.fileInput('fs-sticker-upload', '相片或畫作', 'ImagePlus', T.imageAccept, 'fs-light')}</div>
     <p class="fs-caption">透明 PNG 會保留透明背景。相片和畫作只在這部裝置上處理。</p><p class="fs-error" role="alert"></p>`,
      'fs-dialog fs-stickers',
    )
    A.stickerSamples(sheet)
    function place(a) {
      try {
        add(a)
        sheet.close()
      } catch (e) {
        message(sheet, e.message)
      }
    }
    onKey(
      {
        fstamp: (id) => place(+id),
        fMakeStamp: () =>
          sketch((art) => {
            add(art)
            sheet.close()
          }),
      },
      sheet,
    )
    $('#fs-sticker-upload', sheet).addEventListener('change', async (ev) => {
      const el = ev.currentTarget,
        file = el.files?.[0]
      if (!file) return
      el.disabled = true
      el.value = ''
      try {
        const im = await A.photo(file)
        if (sheet.open) place(A.storeImage(im))
      } catch (e) {
        message(sheet, e.message)
      } finally {
        el.disabled = false
      }
    })
  }
  function projects(save, load, replace, dirty, clear) {
    const t = pop(
      '我的作品',
      `<div class="fs-projects">
     ${small('ffSave', 'FileDown', '儲存作品檔', 'fs-primary')}
     <p class="fs-caption">下載 .json 檔案，下次可繼續編輯。檔案包含稱呼和圖片，請妥善保管。</p>
     ${T.fileInput('fs-project-upload', '開啟作品檔', 'FolderOpen', '.json,application/json', 'fs-light')}
     <p role="alert" class="fs-error"></p>
     <div class="fs-file-actions">${small('ffNew', 'Square', '空白畫紙') + small('ffExample', 'Sparkles', '小晴示範')}</div>
     <p class="fs-info">${ic('Info', 20)}<span>作品不會自動儲存，離開前請先儲存。要與家人分享，請按「完成」下載圖片。</span></p>
     ${small('ffClear', 'Trash2', '共用裝置 · 清除此頁作品', 'fs-text')}
   </div>`,
      'fs-dialog fs-folder',
    )
    const after = (fn, label) => {
      t.close()
      if (dirty) confirmAction('要先儲存目前的作品嗎？', '更換畫紙後，將無法復原尚未儲存的作品。', label, fn, save)
      else fn()
    }
    onKey(
      {
        ffClear: () => {
          t.close()
          confirmAction(
            '清除此頁作品？',
            '這會清除本頁的人物、圖片、手繪和復原紀錄。已下載的檔案須另行刪除。',
            '清除並離開',
            clear,
            dirty ? save : null,
          )
        },
        ffSave: () => {
          save()
          t.close()
        },
        ffNew: () => after(() => replace(false), '開新畫紙'),
        ffExample: async (_, b) => {
          b.disabled = true
          try {
            const q = await FolkFile.read(new Blob([JSON.stringify(studentExample)]))
            if (t.open) after(() => load(q, true), '開啟示範')
          } catch (e) {
            message(t, '示範畫紙未能打開，請重新載入。')
            b.disabled = false
          }
        },
      },
      t,
    )
    $('#fs-project-upload', t).addEventListener('change', async (ev) => {
      const el = ev.currentTarget,
        file = el.files?.[0]
      if (!file) return
      el.disabled = true
      el.value = ''
      message(t, '讀取中…')
      try {
        const d = await FolkFile.read(file)
        if (t.open) after(() => load(d), '開啟檔案')
      } catch (e) {
        message(t, e.message.includes('undefined') ? '未能讀取這份作品檔。' : e.message)
      } finally {
        el.disabled = false
      }
    })
  }
  function finish(d) {
    privacy.names = privacy.art = false
    const { w, h } = M.page(d)
    const t = pop(
      '與家人分享',
      `<div class="fs-out">
     <div class="fs-proof"><canvas id="fs-preview" aria-label="即將下載或分享的圖片"></canvas></div>
     <div class="fs-out-controls">
       <h3>${esc(d.title)}</h3><p class="fs-caption">高清 PNG　·　${w * 2} × ${h * 2}</p>
       <fieldset><legend>分享前請檢查</legend>
       <label class="fs-tick"><input id="fs-hide-names" type="checkbox">隱藏稱呼、作品名稱和留言</label>
       <label class="fs-tick"><input id="fs-hide-art" type="checkbox">隱藏自訂圖片和手繪</label></fieldset>
       <p class="fs-caption">分享的圖片與預覽相同。分享前，請先徵得家人同意。</p>
       <div class="fs-send">${small('fsPng', 'Download', '下載 PNG', 'fs-primary', 'disabled') + small('fsShare', 'Share2', '分享 JPG', 'fs-light', 'disabled')}</div>
       <p class="fs-share-tip" aria-live="polite"></p>
       <p class="fs-error" role="alert"></p>
       <div class="fs-save-print">${small('fsDraft', 'Save', '另存作品檔', 'fs-text') + small('fsPrint', 'Printer', '列印', 'fs-text')}</div>
     </div>
   </div>`,
      'fs-dialog fs-output',
    )
    const hint = $('.fs-share-tip', t),
      send = $('[data-key=fsShare]', t),
      download = $('[data-key=fsPng]', t)
    let file,
      light,
      version = 0,
      can = false
    const size = (b) =>
      b.size >= 1048576 ? (b.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b.size / 1024)) + ' KB'
    const refresh = async () => {
      const current = ++version
      send.disabled = download.disabled = true
      hint.textContent = '正在準備圖片…'
      message(t, '')
      privacy.names = $('#fs-hide-names', t).checked
      privacy.art = $('#fs-hide-art', t).checked
      $('h3', t).textContent = privacy.names ? '我的家族樹' : d.title
      try {
        const old = $('#fs-preview', t)
        old.width = old.height = 1
        const cv = A.exportPage(d, privacy)
        cv.id = 'fs-preview'
        cv.setAttribute('aria-label', '即將下載或分享的圖片')
        old.replaceWith(cv)
        const small = A.make(w, h),
          g = small.getContext('2d')
        g.imageSmoothingQuality = 'high'
        g.drawImage(cv, 0, 0, w, h)
        const [data, jpeg] = await Promise.all([
          pngBlob(cv),
          new Promise((resolve) => small.toBlob(resolve, 'image/jpeg', 0.92)),
        ])
        small.width = small.height = 1
        if (current !== version || !t.open) return
        file = new File([data], '我的家族樹.png', { type: 'image/png' })
        light = jpeg?.type === 'image/jpeg' ? new File([jpeg], '我的家族樹.jpg', { type: 'image/jpeg' }) : file
        can = false
        try {
          can = !!(navigator.share && navigator.canShare?.({ files: [light] }))
        } catch {}
        const ext = light === file ? 'PNG' : 'JPG'
        send.innerHTML = ic(can ? 'Share2' : 'Download', 19) + (can ? '分享 ' : '下載 ') + ext
        hint.textContent = can
          ? '分享用 ' + size(light) + ' ' + ext + '，可在分享選單中選擇 WhatsApp。'
          : '這個瀏覽器不支援直接分享。請先下載 ' + size(light) + ' ' + ext + '，再透過 WhatsApp 傳送。'
        $('.fs-out-controls h3 + .fs-caption', t).textContent =
          '高清 PNG　·　' + w * 2 + ' × ' + h * 2 + '　·　' + size(file)
        send.disabled = download.disabled = false
      } catch {
        hint.textContent = ''
        message(t, '未能產生圖片。請關閉其他分頁後再試。')
      }
    }
    for (const input of $$('input', t)) input.addEventListener('change', refresh)
    t.addEventListener('close', () => {
      version++
      privacy.names = privacy.art = false
      const cv = $('canvas', t)
      cv.width = cv.height = 1
    })
    onKey(
      {
        fsPng: () => {
          saveBlob(file, file.name)
          hint.textContent = '已開始下載高清 PNG。如要繼續編輯，請另存作品檔。'
        },
        fsShare: async () => {
          if (!can) {
            saveBlob(light, light.name)
            hint.textContent = '已開始下載小圖。你可以在 WhatsApp 選取圖片，傳送給家人。'
            return
          }
          try {
            await navigator.share({ files: [light], title: '我的家族樹' })
          } catch (e) {
            if (e.name !== 'AbortError') {
              can = false
              send.innerHTML = ic('Download', 19) + '下載小圖'
              hint.textContent = '未能直接分享。可以下載小圖，再用 WhatsApp 或其他方式傳送。'
            }
          }
        },
        fsPrint: () => window.print(),
        fsDraft: () =>
          confirmAction(
            '保留完整作品？',
            '作品檔包含所有稱呼、相片和手繪，包括預覽中隱藏的內容。請儲存在自己的裝置上，切勿當作圖片傳送。',
            '儲存完整作品',
            () => FamilyStudio.save(),
          ),
      },
      t,
    )
    refresh()
  }
  function print(d) {
    $('#kinPrint')?.remove()
    const wrap = document.createElement('div')
    wrap.id = 'kinPrint'
    const cv = A.exportPage(d, privacy, 1.75),
      wide = d.shape === 'wide'
    const style = document.createElement('style')
    style.textContent =
      '@page{size:A4 ' +
      (wide ? 'landscape' : 'portrait') +
      ';margin:0}@media print{html,body{width:' +
      (wide ? 297 : 210) +
      'mm!important}#kinPrint{padding:10mm!important}}'
    cv.style.cssText = 'width:' + (wide ? 276 : 190) + 'mm;height:' + (wide ? 189 : 276) + 'mm;object-fit:contain'
    wrap.append(style, cv)
    document.body.append(wrap)
  }
  return { confirmAction, poster, relations, stickers, projects, finish, print }
})()

;
// All hit testing lives in page coordinates. Zoom, pan and the selection
// outline are for the editor only and never appear in the shared artwork.
function makeFolkStage({ get, select, commit, pen, warn }) {
  const M = FolkModel,
    A = FolkArt,
    T = FolkTools
  const host = $('.fs-space'),
    board = $('.fs-board'),
    paper = $('#fs-page'),
    ink = $('#fs-ink'),
    targets = $('.fs-targets')
  const pointers = new Map()
  let scale = 1,
    dx = 0,
    dy = 0,
    frame = 0,
    op = null,
    pinch = null,
    metrics,
    ratio = 1,
    stageW = 0,
    stageH = 0
  let inkBase = null,
    dirty = false
  function apply() {
    if (!metrics) return
    const w = host.clientWidth,
      h = host.clientHeight,
      gutter = w < 590 ? 9 : 18
    ratio = Math.max(0.01, Math.min((w - 2 * gutter) / metrics.w, (h - 2 * gutter) / metrics.h)) * scale
    stageW = metrics.w * ratio
    stageH = metrics.h * ratio
    const xMax = Math.max(0, (stageW - w) * 0.5 + gutter),
      yMax = Math.max(0, (stageH - h) * 0.5 + gutter)
    dx = M.clamp(dx, -xMax, xMax)
    dy = M.clamp(dy, -yMax, yMax)
    board.style.width = stageW + 'px'
    board.style.height = stageH + 'px'
    board.style.left = (w - stageW) * 0.5 + dx + 'px'
    board.style.top = (h - stageH) * 0.5 + dy + 'px'
    host.dataset.big = scale > 1.01
    $('[data-key=fsReset]').textContent = Math.round(scale * 100) + '%'
    $('[data-key=fsOut]').disabled = scale <= 1
    $('[data-key=fsIn]').disabled = scale >= 4.5
  }
  function zoomAt(next, x, y, fromX = x, fromY = y) {
    const factor = M.clamp(next, 1, 4.5) / scale
    dx = x - (fromX - dx) * factor
    dy = y - (fromY - dy) * factor
    scale = M.clamp(next, 1, 4.5)
    apply()
  }
  function zoom(n) {
    if (!n) {
      scale = 1
      dx = dy = 0
      apply()
      return
    }
    const { d, pick } = get()
    const focus = M.find(d, pick)
    let x = 0,
      y = 0
    if (focus && n > 0) {
      x = (focus.x - metrics.w * 0.5) * ratio + dx
      y = (focus.y - metrics.h * 0.5) * ratio + dy
    }
    zoomAt(scale * (n > 0 ? 1.4 : 1 / 1.4), 0, 0, x, y)
  }
  function place(el, obj, d) {
    const { w, h } = metrics,
      { hw, hh } = M.box(d, obj, metrics)
    el.style.left = ((obj.x - hw) * 100) / w + '%'
    el.style.top = ((obj.y - hh) * 100) / h + '%'
    el.style.width = (2 * hw * 100) / w + '%'
    el.style.height = (2 * hh * 100) / h + '%'
  }
  function redraw(reset = false) {
    const { d, pick, tool } = get()
    metrics = M.metrics(d)
    if (reset) zoom(0)
    apply()
    A.paintLayer(paper, d, 1)
    A.paintLayer(ink, d, 1, 'ink')
    board.dataset.tool = tool
    const id = document.activeElement?.dataset?.obj
    targets.replaceChildren()
    for (const o of [...d.stamps.filter((x) => x.behind), ...d.nodes, ...d.stamps.filter((x) => !x.behind)]) {
      const el = document.createElement('button')
      el.type = 'button'
      el.dataset.obj = o.id
      el.className = 'fs-target' + ('name' in o ? ' person' : '')
      el.setAttribute(
        'aria-label',
        'name' in o ? '選擇家人 ' + o.name : '選擇貼紙 ' + (M.labels[o.art] || '自訂圖畫'),
      )
      el.title = o.name ?? M.labels[o.art] ?? '自訂圖畫'
      el.tabIndex = tool === 'pen' ? -1 : 0
      el.setAttribute('aria-pressed', pick === o.id)
      place(el, o, d)
      targets.append(el)
      if (id === String(o.id)) el.focus({ preventScroll: true })
    }
  }
  function queue() {
    dirty = true
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        if (!dirty || !op) return
        if (op.drag) {
          A.paintLayer(paper, op.q)
          place(op.el, op.drag, op.q)
        } else if (op.stroke) {
          const c = ink.getContext('2d')
          c.clearRect(0, 0, ink.width, ink.height)
          c.drawImage(inkBase, 0, 0)
          A.stroke(c, op.stroke)
        }
      })
  }
  const relative = (e) => {
    const b = host.getBoundingClientRect()
    return [e.clientX - b.left - b.width * 0.5, e.clientY - b.top - b.height * 0.5]
  }
  function fingers() {
    const [[x, y], [u, v]] = [...pointers.values()]
    return { x: (x + u) / 2, y: (y + v) / 2, len: Math.max(1, Math.hypot(x - u, y - v)) }
  }
  function start(e) {
    if (e.button !== 0 || !metrics || pointers.size >= 2) return
    const { d, tool } = get()
    e.preventDefault()
    const [x, y] = relative(e)
    pointers.set(e.pointerId, [x, y])
    host.setPointerCapture(e.pointerId)
    if (pointers.size === 2) {
      op = null
      dirty = false
      redraw()
      pinch = { ...fingers(), scale, dx, dy }
      return
    }
    const el = e.target.closest('[data-obj]')
    const pt = T.at(e, board, metrics.w, metrics.h)
    const isPaper = board.contains(e.target)
    if (tool === 'pen' && isPaper) {
      const remaining = M.limit.points - d.strokes.reduce((sum, s) => sum + s.pts.length, 0)
      if (d.strokes.length >= M.limit.strokes || remaining <= 0) {
        warn('筆跡已滿，可以復原幾筆再畫。')
        return
      }
      inkBase ??= A.make(1)
      inkBase.width = ink.width
      inkBase.height = ink.height
      inkBase.getContext('2d').drawImage(ink, 0, 0)
      op = { stroke: T.makeStroke(pen, pt, d.shape), remaining }
      queue()
    } else op = { x, y, dx, dy, pt, el, id: el ? +el.dataset.obj : 0 }
  }
  function move(e) {
    if (!pointers.has(e.pointerId)) return
    const [x, y] = relative(e)
    pointers.set(e.pointerId, [x, y])
    if (pinch) {
      if (pointers.size < 2) return
      const now = fingers()
      scale = pinch.scale
      dx = pinch.dx
      dy = pinch.dy
      zoomAt((pinch.scale * now.len) / pinch.len, now.x, now.y, pinch.x, pinch.y)
      return
    }
    if (!op) return
    if (op.stroke) {
      for (const ev of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
        if (op.stroke.pts.length >= op.remaining) break
        T.extend(op.stroke, T.at(ev, board, metrics.w, metrics.h))
      }
      queue()
      return
    }
    if (!op.moved && Math.hypot(x - op.x, y - op.y) < 4) return
    op.moved = true
    if (!op.id) {
      dx = op.dx + x - op.x
      dy = op.dy + y - op.y
      apply()
      return
    }
    if (!op.drag) {
      op.q = M.copy(get().d)
      op.drag = M.find(op.q, op.id)
      op.startX = op.drag.x
      op.startY = op.drag.y
      if ('name' in op.drag) op.q.manual = true
      op.el.classList.add('moving')
    }
    op.drag.x = op.startX + (x - op.x) / ratio
    op.drag.y = op.startY + (y - op.y) / ratio
    M.confine(op.q, op.drag, metrics)
    queue()
  }
  function end(e) {
    if (!pointers.delete(e.pointerId)) return
    if (!pointers.size) pinch = null
    if (!op) return
    const old = op
    op = null
    dirty = false
    if (e.type !== 'pointerup') {
      redraw()
      return
    }
    const { d, pick, tool } = get()
    if (old.stroke) {
      const q = M.copy(d)
      q.strokes.push(old.stroke)
      commit(q, 0, 'pen')
    } else if (old.drag) commit(old.q, old.id)
    else if (!old.moved && tool !== 'pen') select(old.id, old.id !== 0 && old.id === pick)
  }
  function key(e) {
    const el = e.target.closest('[data-obj]')
    if (!el) return
    const directions = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }
    if (!Object.hasOwn(directions, e.key)) return
    e.preventDefault()
    const q = M.copy(get().d),
      o = M.find(q, +el.dataset.obj),
      [x, y] = directions[e.key],
      step = e.shiftKey ? 32 : 6
    if ('name' in o) q.manual = true
    o.x += x * step
    o.y += y * step
    M.confine(q, o)
    commit(q, o.id)
  }
  host.addEventListener('keydown', key)
  host.addEventListener('click', (e) => {
    const el = e.target.closest('[data-obj]')
    if (el && e.detail === 0) select(+el.dataset.obj, get().pick === +el.dataset.obj)
  })
  host.addEventListener(
    'wheel',
    (e) => {
      if (!e.ctrlKey && scale === 1) return
      e.preventDefault()
      if (e.ctrlKey) zoomAt(scale * Math.exp(-e.deltaY / 340), ...relative(e))
      else {
        dx -= e.deltaX
        dy -= e.deltaY
        apply()
      }
    },
    { passive: false },
  )
  host.addEventListener('pointerdown', start)
  host.addEventListener('pointermove', move)
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) host.addEventListener(type, end)
  const resize = new ResizeObserver(apply)
  resize.observe(host)
  function dispose() {
    resize.disconnect()
    cancelAnimationFrame(frame)
    for (const layer of [inkBase, paper, ink]) if (layer) layer.width = layer.height = 1
  }
  return { redraw, zoom, dispose }
}

;
const FamilyStudio = (() => {
  const M = FolkModel,
    A = FolkArt,
    T = FolkTools,
    S = FolkSheets
  const pen = { color: M.colors[0], index: 1, erase: false }
  const { icon } = T
  const action = (k, svg, s, cls = '', attrs = '') =>
    btn(
      k,
      ic(svg, 19) + '<span>' + s + '</span>',
      (attrs.includes('aria-label') ? '' : 'aria-label="' + esc(s) + '" ') + attrs,
      cls,
    )
  let d,
    example = false,
    pristine = null,
    pick = 0,
    tool = 'move',
    stage,
    token = 0,
    shown = false
  let undo = [],
    redo = [],
    toastId,
    backY = 0,
    gesture = null
  const dirty = () => d && d !== pristine
  const selected = () => M.find(d, pick)
  const isPerson = (o) => o && 'name' in o
  const newShape = () => (innerWidth / innerHeight < 0.98 ? 'tall' : 'wide')
  function guard(e) {
    if (dirty()) {
      e.preventDefault()
      e.returnValue = ''
    }
  }
  function track() {
    window.removeEventListener('beforeunload', guard)
    if (dirty()) window.addEventListener('beforeunload', guard)
    const b = $('[data-key=fsFiles]')
    if (b) {
      b.classList.toggle('fs-unsaved', !!dirty())
      b.title = dirty() ? '未儲存，開啟作品檔選單' : '作品檔'
    }
  }
  function toast(t) {
    const el = $('.fs-toast')
    if (!el) return
    el.textContent = t
    clearTimeout(toastId)
    toastId = setTimeout(() => {
      el.textContent = ''
    }, 3300)
  }
  function prune() {
    const used = new Set()
    for (const obj of [d, pristine, ...undo.map((x) => x.d), ...redo.map((x) => x.d)]) {
      if (obj) for (const n of [...obj.nodes, ...obj.stamps]) if (typeof n.art === 'string') used.add(n.art)
    }
    A.prune(used)
  }
  function start(q, isSample = false) {
    d = pristine = q
    example = isSample
    undo = []
    redo = []
    pick = 0
    tool = 'move'
    prune()
    refresh(true)
  }
  function snapshot() {
    return { d, example, pick, tool }
  }
  function commit(q, id = pick, mode = 'move') {
    FolkFile.room(q)
    undo.push(snapshot())
    if (undo.length > 55) undo.shift()
    redo = []
    d = q
    example = false
    pick = id
    tool = mode
    const shapeChange = undo.at(-1).d.shape !== q.shape
    prune()
    refresh(shapeChange)
  }
  function travel(from, to) {
    if (!from.length) return
    to.push(snapshot())
    const entry = from.pop(),
      reset = entry.d.shape !== d.shape
    ;({ d, pick, tool, example } = entry)
    refresh(reset)
  }
  function save() {
    try {
      saveBlob(FolkFile.draft(d), '我的家族樹.dd365.json')
      pristine = d
      track()
      prune()
      toast('已開始下載作品檔。下次選「開啟作品檔」即可繼續編輯。')
    } catch (e) {
      toast(e.message)
    }
  }
  function edit(id = 0, self = false, anchor = 0) {
    if (!id && !self && d.nodes.length >= M.limit.nodes) {
      toast('畫紙上最多 32 位家人。')
      return
    }
    const item = id ? M.find(d, id) : null
    FolkMember.launch(d, {
      item,
      anchor,
      self,
      onClose: prune,
      done: (values, rel, also, from) => {
        const q = self ? M.empty(d.shape) : M.copy(d)
        if (item) {
          Object.assign(M.find(q, id), values)
          commit(q, id)
        } else {
          const n = M.addPerson(q, { ...values }, from, rel)
          for (const i of also) {
            if (rel === 'up') M.connect(q, 'mate', i, n)
            else M.connect(q, 'down', i, n)
          }
          if (!q.manual) M.arrange(q)
          FolkFile.room(q)
          if (self) {
            // Do not prune the new drawing between flattening and committing.
            d = pristine = M.empty(q.shape)
            undo = []
            redo = []
            example = false
            pick = 0
            tool = 'move'
            stage.zoom(0)
          }
          commit(q, n)
          if (self) $('.fs-stage-note').textContent = '選「加家人」繼續創作'
        }
      },
    })
  }
  function add() {
    if (!d.nodes.length) {
      edit()
      return
    }
    if (isPerson(selected())) {
      edit(0, false, pick)
      return
    }
    choose(true)
  }
  function choose(forNew = false) {
    if (!d.nodes.length) {
      add()
      return
    }
    const sheet = pop(
      forNew ? '新人物與誰有關係？' : '選一位家人',
      `<div class="fs-pickset">${d.nodes.map((n) => btn('fsWho ' + n.id, `<canvas width="128" height="128" data-who="${n.id}"></canvas><span>${esc(n.name)}</span>`)).join('')}</div>${forNew ? action('fsWho 0', 'UserRoundPlus', '暫不連線', 'fs-light') : ''}`,
      'fs-dialog fs-people',
    )
    for (const c of $$('[data-who]', sheet))
      A.faceArt(c.getContext('2d'), M.find(d, +c.dataset.who).art, 64, 64, 128)
    onKey(
      {
        fsWho: (v) => {
          sheet.close()
          if (forNew) edit(0, false, +v)
          else select(+v, false)
        },
      },
      sheet,
    )
  }
  function remove() {
    const s = selected()
    if (!s) return
    const q = M.copy(d)
    M.remove(q, pick)
    commit(q, 0)
    toast((isPerson(s) ? '已移除人物和相關連線' : '已移除貼紙') + '，可以按「復原」。')
  }
  function stamp(art) {
    if (d.stamps.length >= M.limit.stamps) throw Error('畫紙上最多 45 張貼紙，請先移除一張。')
    const q = M.copy(d),
      n = { id: M.nextId(q), art, width: typeof art === 'string' ? 260 : 158, turn: 0, x: 0, y: 0 }
    q.stamps.push(n)
    const { w, h } = M.page(q)
    M.freePlace(q, n, { x: w * 0.24, y: h * 0.53 })
    commit(q, n.id)
  }
  function arrange() {
    const q = M.arrange(M.copy(d))
    commit(q)
    stage.zoom(0)
    toast('已按輩分排列，貼紙和手繪保持原位。')
  }
  function select(id, again = false) {
    if (tool === 'pen') return
    pick = id
    tool = 'move'
    if (again && isPerson(selected())) edit(id)
    else refresh()
  }
  function controls() {
    const s = selected()
    const del = icon('fsDelete', '移除', 'Trash2', '', 19, 'fs-remove')
    const top = (label, sub = '', icon = '') =>
      `<div class="fs-side-head">${icon ? ic(icon, 22) : ''}<div><h2>${label}</h2>${sub ? '<p>' + sub + '</p>' : ''}</div></div>`
    const member = action('fsAdd', 'UserRoundPlus', d.nodes.length ? '加家人' : '加入第一人', 'fs-primary')
    const reset = action('fsArrange', 'Network', '自動排列', 'fs-light', d.nodes.length < 2 ? 'disabled' : '')
    const roster = action('fsList', 'Users', '全部家人', 'fs-light', !d.nodes.length ? 'disabled' : '')
    const large = `<div class="fs-extra">${reset}${roster}</div>`
    if (tool === 'pen')
      return `<div class="fs-mode-paint">
     ${top('自由畫', '直接在畫紙上寫字或畫畫。擦膠只會擦去手繪筆跡。', 'Brush')}
     ${T.brush(pen)}
     <div class="fs-pen-actions">${action('fsClearInk', 'Trash2', '清除手繪', 'fs-text', !d.strokes.length ? 'disabled' : '') + action('fsMove', 'Check', '完成繪畫', 'fs-primary')}</div>
   </div>`
    if (s && !isPerson(s))
      return `<div class="fs-mode-stamp">
     ${top(M.labels[s.art] || '自訂畫作', '拖動貼紙，或調整大小和角度。', 'Sticker')}
     <label class="fs-slider">大小<input type="range" id="fs-width" min="50" max="500" step="2" value="${s.width}" aria-label="貼紙大小"></label>
     <label class="fs-slider">角度<input type="range" id="fs-turn" min="-180" max="180" value="${s.turn}" aria-label="貼紙角度"></label>
     <div class="fs-stamp-actions">${del + icon('fsCopy', '複製貼紙', 'Copy') + icon('fsLayer', s.behind ? '移到人物前方' : '移到人物後方', s.behind ? 'BringToFront' : 'SendToBack', T.pressed(!!s.behind)) + action('fsMove', 'Check', '完成', 'fs-primary')}</div>
   </div>`
    if (s) {
      const count = d.edges.filter((e) => e.a === s.id || e.b === s.id).length
      return `<div class="fs-mode-person">
       <div class="fs-identity"><canvas width="162" height="162" id="fs-idpic"></canvas><div><h2>${esc(s.name)}</h2><p>${count ? '已連接 ' + count + ' 位家人' : '尚未連接其他家人'}</p></div></div>
       <div class="fs-person-actions">${member + action('fsEdit', 'Pencil', '修改頭像和稱呼', 'fs-light') + action('fsBond', 'Link2', '關係線', 'fs-light', d.nodes.length < 2 ? 'disabled' : '') + del}</div>${large}
     </div>`
    }
    if (example)
      return `<div class="fs-mode-welcome">
     <div class="fs-welcome-image"><canvas width="232" height="232" data-stamp="10"></canvas><canvas width="100" height="100" data-stamp="0"></canvas></div>
     <div class="fs-invite"><span>創作時間</span><h2>畫出我們一家</h2><p>選用插畫或相片，也可以親手畫出你重視的人。</p></div>
     <div class="fs-invite-actions">${action('fsStart', 'UserRoundPlus', '從我開始', 'fs-primary') + action('fsUse', 'Pencil', '修改示範', 'fs-light')}</div>
   </div>`
    return `<div class="fs-mode-empty">${top(d.nodes.length ? '我的家人' : '一張新畫紙', d.nodes.length ? '點選人物可修改頭像，拖動可移動位置。' : '加入一位你重視的人，或先畫一幅畫。', 'Users')}
     <div class="fs-normal-actions">${member + roster + reset}</div>
   </div>`
  }
  function refresh(reset = false) {
    track()
    if (!stage || !shown) return
    if (pick && !selected()) pick = 0
    const panel = $('.fs-panel')
    const hint = $('.fs-stage-note')
    hint.innerHTML = example
      ? '<b>示範</b> 點選人物可換頭像，拖動可移位'
      : tool === 'pen'
        ? '畫筆模式　·　雙指張開可放大畫紙'
        : d.nodes.length + ' 位家人　·　' + (d.manual ? '自由排列' : '自動排列')
    $('[data-key=fsUndo]').disabled = !undo.length
    $('[data-key=fsRedo]').disabled = !redo.length
    $('[data-key=fsMove].fs-tool').setAttribute('aria-pressed', tool === 'move')
    $('[data-key=fsPaint]').setAttribute('aria-pressed', tool === 'pen')
    $('[data-key=fsArrange].fs-tool').disabled = d.nodes.length < 2
    $('[data-key=fsList].fs-tool').disabled = d.nodes.length < 1
    panel.innerHTML = controls()
    if (tool === 'pen') T.bindBrush($('.fs-brush', panel), pen)
    if ($('#fs-idpic')) A.faceArt($('#fs-idpic').getContext('2d'), selected().art, 81, 81, 162)
    A.stickerSamples(panel)
    stage.redraw(reset)
  }
  function slider(el, finish) {
    if (!el.matches('#fs-width,#fs-turn')) return
    if (!gesture) gesture = M.copy(d)
    const o = M.find(gesture, pick)
    if (!o || isPerson(o)) {
      gesture = null
      return
    }
    o[el.id === 'fs-width' ? 'width' : 'turn'] = +el.value
    M.confine(gesture, o)
    if (finish) {
      const q = gesture
      gesture = null
      const id = el.id,
        focused = el.matches(':focus-visible')
      commit(q, pick)
      if (focused) $('#' + id)?.focus({ preventScroll: true })
    } else {
      A.paintLayer($('#fs-page'), gesture)
      const b = M.box(gesture, o),
        r = M.page(gesture),
        target = $('[data-obj="' + pick + '"]')
      target.style.cssText =
        'left:' +
        ((o.x - b.hw) * 100) / r.w +
        '%;top:' +
        ((o.y - b.hh) * 100) / r.h +
        '%;width:' +
        (b.hw * 200) / r.w +
        '%;height:' +
        (b.hh * 200) / r.h +
        '%'
    }
  }
  function close() {
    token++
    shown = false
    stage?.dispose()
    stage = null
    gesture = null
    document.body.classList.remove('fs-on')
    render()
    scrollTo(0, backY)
    $('[data-key=craft]')?.focus({ preventScroll: true })
  }
  function keyDown(e) {
    if (!shown || !stage || $('dialog[open]') || e.target.matches('input,select,textarea')) return
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault()
      if (e.shiftKey) travel(redo, undo)
      else travel(undo, redo)
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault()
      save()
    } else if (e.key === 'Escape') {
      pick = 0
      tool = 'move'
      refresh()
    } else if (e.key === 'Delete' && pick) {
      e.preventDefault()
      remove()
    }
  }
  window.addEventListener('keydown', keyDown)
  const actions = {
    fsBack: close,
    fsStart: () => edit(0, true),
    fsUse: () => {
      pick = d.nodes[0].id
      refresh()
      edit(pick)
    },
    fsMove: () => {
      pick = 0
      tool = 'move'
      refresh()
    },
    fsPaint: () => {
      tool = 'pen'
      pick = 0
      refresh()
    },
    fsSticker: () => S.stickers(stamp),
    fsPaper: () => S.poster(d, (q) => commit(q, pick)),
    fsArrange: arrange,
    fsList: () => choose(),
    fsAdd: add,
    fsEdit: () => edit(pick),
    fsBond: () => S.relations(d, selected(), (q) => commit(q, pick)),
    fsIn: () => stage.zoom(1),
    fsOut: () => stage.zoom(-1),
    fsReset: () => stage.zoom(0),
    fsCopy: () => {
      const orig = selected()
      if (!orig || isPerson(orig)) return
      const q = M.copy(d),
        n = { ...orig, id: M.nextId(d) }
      if (q.stamps.length >= M.limit.stamps) {
        toast('畫紙上最多 45 張貼紙。')
        return
      }
      q.stamps.push(n)
      M.freePlace(q, n, orig)
      try {
        commit(q, n.id)
      } catch (e) {
        toast(e.message)
      }
    },
    fsLayer: () => {
      const q = M.copy(d),
        o = M.find(q, pick)
      if (!o || isPerson(o)) return
      if (o.behind) delete o.behind
      else o.behind = true
      q.stamps = q.stamps.filter((x) => x !== o)
      q.stamps.push(o)
      commit(q, pick)
      toast(o.behind ? '已移到人物後方' : '已移到人物前方')
    },
    fsDelete: remove,
    fsUndo: () => travel(undo, redo),
    fsRedo: () => travel(redo, undo),
    fsClearInk: () => commit({ ...M.copy(d), strokes: [] }, 0, 'pen'),
    fsFiles: () =>
      S.projects(
        save,
        (q, sample = false) => start(q, sample),
        () => start(M.empty(newShape())),
        dirty(),
        () => {
          d = pristine = null
          example = false
          undo = []
          redo = []
          gesture = null
          pick = 0
          tool = 'move'
          clearTimeout(toastId)
          track()
          A.prune(new Set())
          close()
        },
      ),
    fsFinish: () => S.finish(d),
  }
  async function open() {
    if (shown) return
    backY = scrollY
    stopKin()
    shown = true
    document.title = '我的家族樹 · DD365 / 2027'
    const seq = ++token
    window.scrollTo(0, 0)
    document.body.classList.add('fs-on')
    stageRoot.innerHTML = `<div class="fs-work"><header class="fs-header"><div class="fs-hleft">
     ${action('fsBack', 'ArrowLeft', '返回遊戲', 'fs-previous', 'aria-label="返回「怎樣稱呼親戚」遊戲"')}<i></i><h1>我的家族樹</h1>
   </div><div class="fs-hright">${action('fsFiles', 'FolderOpen', '作品檔', 'fs-files', 'disabled aria-label="儲存或開啟作品檔"') + action('fsFinish', 'Share2', '完成', 'fs-end', 'disabled')}</div></header>
   <div class="fs-main">
    <main class="fs-desk" aria-label="創作桌">
     <nav class="fs-tools" aria-label="畫紙工具">
       <div class="fs-history">${icon('fsUndo', '復原', 'Undo2', 'disabled') + icon('fsRedo', '重做', 'Redo2', 'disabled')}</div>
       <div class="fs-toolset">${[
         ['fsMove', 'Move', '移動'],
         ['fsPaint', 'Brush', '畫筆'],
         ['fsSticker', 'Sticker', '貼紙'],
         ['fsPaper', 'Palette', '畫紙'],
         ['fsArrange', 'Network', '排好'],
         ['fsList', 'Users', '家人'],
       ]
         .map(([id, svg, label]) => action(id, svg, label, 'fs-tool', id === 'fsMove' ? T.pressed(true) : ''))
         .join('')}</div>
     </nav>
     <div class="fs-space"><div class="fs-board">
       <canvas id="fs-page" aria-label="家族樹畫紙"></canvas><canvas id="fs-ink" aria-label="手繪圖層"></canvas><div class="fs-targets"></div>
     </div></div>
     <div class="fs-status"><span class="fs-stage-note">正在準備畫紙…</span>
      <div class="fs-zoom">${icon('fsOut', '縮小', 'Minus', '', 17) + btn('fsReset', '100%', 'title="還原大小" aria-label="查看整張畫紙"') + icon('fsIn', '放大', 'Plus', '', 17)}</div>
     </div>
    </main>
    <aside class="fs-rail" aria-label="編輯工具"><div class="fs-panel"></div><div class="fs-security">${ic('LockKeyhole', 17)}<p>作品只保留在此分頁。<br>離開前請儲存作品檔。</p></div></aside>
   </div>
   <div class="fs-toast" role="status" aria-live="polite"></div></div>`
    const work = $('.fs-work')
    $('.fs-main').inert = true
    onKey(actions, work)
    try {
      await A.start()
    } catch {
      if (seq === token) $('.fs-stage-note').textContent = '未能開啟畫紙，請試用完整瀏覽器。'
      return
    }
    if (seq !== token) return
    $('.fs-main').inert = false
    $('[data-key=fsFiles]').disabled = $('[data-key=fsFinish]').disabled = false
    work.addEventListener('input', (e) => slider(e.target, false))
    work.addEventListener('change', (e) => slider(e.target, true))
    stage = makeFolkStage({ get: () => ({ d, pick, tool }), select, commit, pen, warn: toast })
    if (!d) start(M.sample(newShape()), true)
    else refresh(true)
  }
  return {
    open,
    active: () => shown,
    print: () => {
      if (shown && d) S.print(d)
    },
    save,
  }
})()
if (stageRoot.dataset.open === 'studio' || location.hash === '#studio') FamilyStudio.open()

})();