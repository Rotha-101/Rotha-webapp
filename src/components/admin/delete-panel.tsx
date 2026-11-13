import { ConfirmAction } from "@/components/admin/confirm-action";
import { Panel } from "@/components/admin/page-header";
import type { FormAction } from "@/lib/cms/action-state";

/** The "danger zone" at the bottom of an edit page. Render it only for roles
 *  with content:delete — the action re-checks regardless. */
export function DeletePanel({
  action,
  id,
  noun,
  name,
  body,
}: {
  action: FormAction;
  id: string;
  noun: string;
  name: string;
  body: string;
}) {
  return (
    <Panel title={`Delete ${noun}`} id="delete">
      <div>
        <ConfirmAction
          action={action}
          fields={{ id }}
          triggerLabel={`Delete ${noun}`}
          title={`Delete ${name}?`}
          body={body}
          confirmLabel={`Delete ${noun}`}
          pendingLabel="Deleting…"
        />
      </div>
    </Panel>
  );
}
