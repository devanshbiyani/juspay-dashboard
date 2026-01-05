import { 
    LayoutDashboard, 
    ShoppingBag, 
    FolderOpen, 
    BookOpen, 
    Smartphone, 
    IdCard, // Changed from BadgeId to IdCard
    Building2, 
    BookType, 
    MessageSquare 
} from 'lucide-react';

export const Dashboards = {
  'Default': { inner: [], icon: LayoutDashboard },
  'eCommerce': { inner: ['Products', 'Billing', 'Invoice'], icon: ShoppingBag },
  'Projects': { inner: ['Timeline', 'Kanban', 'List'], icon: FolderOpen },
  'Online Courses': { inner: ['My Courses', 'Certificates', 'Resources'], icon: BookOpen },
}

export const Pages = {
  'User Profile': { inner: ['Overview', 'Projects', 'Campaigns'], icon: Smartphone },
  'Account': { inner: ['Settings', 'Security', 'Billing'], icon: IdCard }, // Updated usage
  'Corporate': { inner: ['About', 'Team', 'Contact'], icon: Building2 },
  'Blog': { inner: ['Posts', 'Details', 'Editor'], icon: BookType },
  'Social': { inner: ['Feed', 'Profile', 'Chat'], icon: MessageSquare },
}