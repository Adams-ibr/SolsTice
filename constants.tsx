// FIX: Using a namespace import for React to solve JSX intrinsic element type errors.
import * as React from 'react';
import type { Product, BlogPost, NavLink, Stat, Service, Testimonial, TeamMember } from './types';
import { SourcingIcon, LogisticsIcon, QualityIcon, ExportIcon } from './components/icons';

export const NAV_LINKS: NavLink[] = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
];

export const PRODUCTS: Product[] = [];

export const BLOG_POSTS: BlogPost[] = [];

export const STATS: Stat[] = [
    { value: '7093324', label: 'Company registration (RC)' },
    { value: '2023', label: 'Year incorporated' },
];

export const SERVICES: Service[] = [
    { id: 1, name: 'General Trading & Procurement', description: 'Sourcing, purchasing and distribution of goods to agreed specifications, subject to confirmed supplier capability and commercial terms.', icon: <SourcingIcon /> },
    { id: 2, name: 'Agriculture & Agro-allied', description: 'Potential supply chain services across agricultural commodities, aggregation, grading, storage, packaging and distribution, subject to facilities and approvals.', icon: <QualityIcon /> },
    { id: 3, name: 'Import, Export & Distribution', description: 'Trade coordination for merchandise, machinery and agricultural products. Current registrations and product-specific approvals must be confirmed for each engagement.', icon: <LogisticsIcon /> },
    { id: 4, name: 'Construction, Logistics & Property', description: 'Registered commercial scope includes construction, road transport and property-related services. Projects are assessed against available resources and regulatory requirements.', icon: <ExportIcon /> },
];

// Client testimonials and team profiles are omitted until management supplies approved, current details.
export const TESTIMONIALS: Testimonial[] = [];
export const TEAM_MEMBERS: TeamMember[] = [];
