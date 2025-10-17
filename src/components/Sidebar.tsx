import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  Home,
  Users,
  Settings,
  FileText,
  BarChart3,
  Package,
  ShoppingCart,
  CreditCard,
  ClipboardList,
  Menu,
  LogOut,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarProps {
  className?: string;
}

interface NavItem {
  title: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    title: 'Sistemas',
    href: '/systems',
    icon: Home,
  },
  {
    title: 'Usuarios',
    href: '/users',
    icon: Users,
  },
{
  title: 'Dashboard',
  icon: LayoutDashboard,
  children: [
    {
      title: 'Gerencia',
      href: '/gerencia',
      icon: BarChart3,
    },
    {
      title: 'Soporte',
      href: '/soporte',
      icon: FileText,
    },
  ],
},
{
  title: 'Mantenimiento Planes',
  href: '/plans-management',
  icon: ClipboardList,
},
//   {
//     title: 'Productos',
//     href: '/products',
//     icon: Package,
//   },
//   {
//     title: 'Pedidos',
//     href: '/orders',
//     icon: ShoppingCart,
//     badge: '12',
//   },
//   {
//     title: 'Ventas',
//     href: '/sales',
//     icon: CreditCard,
//   },
//   {
//     title: 'Reportes',
//     href: '/reports',
//     icon: BarChart3,
//   },
//   {
//     title: 'Documentos',
//     href: '/documents',
//     icon: FileText,
//   },
//   {
//     title: 'Configuración',
//     href: '/settings',
//     icon: Settings,
//   },
];

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
  const location = useLocation();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const toggleMenu = (title: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg overflow-hidden">
              <img
                src="/favicon.ico"
                alt="ACTEC logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-lg font-bold text-primary">ACTEC ADMIN</h2>
              <p className="text-xs text-muted-foreground">Admin Panel</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* User Info */}
      {!collapsed && user && (
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">
                {user.email}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <ScrollArea className="flex-1 p-4">
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;

            if (item.children) {
              const isOpen = openMenus[item.title];
              return (
                <div key={item.title}>
                  <Button
                    variant="ghost"
                    className={cn(
                      'w-full justify-start h-10',
                      collapsed && 'px-2'
                    )}
                    onClick={() => toggleMenu(item.title)}
                  >
                    <item.icon className={cn('h-4 w-4', !collapsed && 'mr-3')} />
                    {!collapsed && (
                      <>
                        <span className="flex-1 text-left">{item.title}</span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </>
                    )}
                  </Button>

                  {isOpen && !collapsed && (
                    <div className="ml-6 mt-2 space-y-1">
                      {item.children.map((child) => {
                        const childActive = location.pathname === child.href;
                        return (
                          <Link key={child.href} to={child.href || '#'}>
                            <Button
                              variant={childActive ? 'secondary' : 'ghost'}
                              className={cn(
                                'w-full justify-start h-9 text-sm',
                                childActive && 'bg-secondary font-medium'
                              )}
                            >
                              <child.icon className="h-4 w-4 mr-2" />
                              {child.title}
                            </Button>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link key={item.href} to={item.href || '#'}>
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  className={cn(
                    'w-full justify-start h-10',
                    collapsed && 'px-2',
                    isActive && 'bg-secondary font-medium'
                  )}
                >
                  <item.icon className={cn('h-4 w-4', !collapsed && 'mr-3')} />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Button>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className={cn(
            'w-full justify-start h-10 text-destructive hover:text-destructive hover:bg-destructive/10',
            collapsed && 'px-2'
          )}
        >
          <LogOut className={cn('h-4 w-4', !collapsed && 'mr-3')} />
          {!collapsed && 'Cerrar Sesión'}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div
        className={cn(
          'hidden md:flex h-screen flex-col border-r bg-background transition-all duration-300',
          collapsed ? 'w-16' : 'w-64',
          className
        )}
      >
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden fixed top-4 left-4 z-50"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
}
