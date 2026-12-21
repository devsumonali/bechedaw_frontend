import { ResourcePage } from "@/components/admin-dashboard/resource-page";

export default async function AdminResourcePage({ params }: PageProps<"/dashboard/admin/[section]">) { const { section } = await params; return <ResourcePage resource={section}/>; }
