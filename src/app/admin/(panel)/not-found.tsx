import NextLink from "next/link";

import { PageHeader, Panel } from "@/components/admin/page-header";
import { Button } from "@/components/primitives/button";
import { Text } from "@/components/primitives/text";

// Rendered inside the admin shell for unknown ids (/admin/projects/<gone>) and
// unknown admin paths ([...missing]), instead of the public site's 404.
export default function AdminNotFound() {
  return (
    <>
      <PageHeader title="Not found" />
      <Panel>
        <Text variant="body-md">This item does not exist — it may have been deleted.</Text>
        <div>
          <Button variant="secondary" asChild>
            <NextLink href="/admin">Back to the dashboard</NextLink>
          </Button>
        </div>
      </Panel>
    </>
  );
}
