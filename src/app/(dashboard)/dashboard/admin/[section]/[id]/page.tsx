import { AdminRecordDetails } from '../../../../../../(dashboard)/dashboard/admin/RecordDetails';

export default async function AdminRecordPage({ params }: PageProps<'/dashboard/admin/[section]/[id]'>) {
    const { section, id } = await params;
    return <AdminRecordDetails resource={section} id={id} />;
}
