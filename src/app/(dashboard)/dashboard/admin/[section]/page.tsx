import { ResourcePage } from '../../../../../(dashboard)/dashboard/admin/ResourcePage';

export default async function AdminResourcePage({
    params,
}: PageProps<'/dashboard/admin/[section]'>) {
    const { section } = await params;
    return <ResourcePage resource={section} />;
}
