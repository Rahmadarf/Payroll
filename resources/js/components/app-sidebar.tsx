import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    BookOpen,
    Building2,
    Briefcase,
    DollarSign,
    FileSpreadsheet,
    FolderGit2,
    LayoutGrid,
    Receipt,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import payroll from '@/routes/payroll';
import employee from '@/routes/employee';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const adminNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: payroll.dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Employees',
        href: payroll.employees.index(),
        icon: Users,
    },
    {
        title: 'Departments',
        href: payroll.departments.index(),
        icon: Building2,
    },
    {
        title: 'Positions',
        href: payroll.positions.index(),
        icon: Briefcase,
    },
    {
        title: 'Salary Components',
        href: payroll.salaryComponents.index(),
        icon: DollarSign,
    },
    {
        title: 'Payroll Runs',
        href: payroll.payrollRuns.index(),
        icon: FileSpreadsheet,
    },
    {
        title: 'Pay Slips',
        href: payroll.paySlips.index(),
        icon: Receipt,
    },
    {
        title: 'Reports',
        href: payroll.reports.summary(),
        icon: BarChart3,
    },
];

const employeeNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: employee.dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'My Pay Slips',
        href: employee.paySlips.index(),
        icon: Receipt,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const auth = usePage().props.auth as { user?: { role?: string } } | undefined;
    const isAdmin = auth?.user?.role === 'admin';
    const navItems = isAdmin ? adminNavItems : employeeNavItems;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
