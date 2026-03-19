import { NextRequest, NextResponse } from 'next/server';
import { createServiceRoleClient } from '@/lib/supabase/server';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Verify that profile_id belongs to the given project (as client or manager).
 */
async function verifyProjectAccess(
  supabase: ReturnType<typeof createServiceRoleClient>,
  projectId: string,
  profileId: string
): Promise<boolean> {
  if (!UUID_RE.test(projectId) || !UUID_RE.test(profileId)) return false;

  const { data } = await supabase
    .from('projects')
    .select('id')
    .eq('id', projectId)
    .or(`client_id.eq.${profileId},manager_id.eq.${profileId}`)
    .maybeSingle();

  return !!data;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const stage = searchParams.get('stage');
    const projectId = searchParams.get('project_id');
    const profileId = searchParams.get('profile_id');

    if (!stage) {
      return NextResponse.json({ error: 'stage parameter is required' }, { status: 400 });
    }

    const stageNumber = parseInt(stage, 10);
    if (isNaN(stageNumber) || stageNumber < 1 || stageNumber > 14) {
      return NextResponse.json({ error: 'stage must be a number between 1 and 14' }, { status: 400 });
    }

    const supabase = createServiceRoleClient();

    const { data: items, error: itemsError } = await supabase
      .from('stage_checklist_items')
      .select('*')
      .eq('stage_number', stageNumber)
      .eq('is_active', true)
      .order('order_index');

    if (itemsError) {
      return NextResponse.json({ error: itemsError.message }, { status: 500 });
    }

    let responses: Record<string, boolean> = {};

    if (projectId) {
      // Verify caller has access to this project
      if (!profileId) {
        return NextResponse.json({ error: 'profile_id is required when project_id is provided' }, { status: 400 });
      }

      const hasAccess = await verifyProjectAccess(supabase, projectId, profileId);
      if (!hasAccess) {
        return NextResponse.json({ error: 'Access denied' }, { status: 403 });
      }

      const { data: respData, error: respError } = await supabase
        .from('checklist_responses')
        .select('item_id, is_checked')
        .eq('project_id', projectId)
        .eq('stage_number', stageNumber);

      if (respError) {
        return NextResponse.json({ error: respError.message }, { status: 500 });
      }

      if (respData) {
        for (const r of respData) {
          responses[r.item_id] = r.is_checked;
        }
      }
    }

    return NextResponse.json({ items, responses });
  } catch (error) {
    console.error('Stage checklists GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { item_id, project_id, stage_number, profile_id } = body;

    if (!item_id || !project_id || stage_number === undefined || !profile_id) {
      return NextResponse.json(
        { error: 'item_id, project_id, stage_number, and profile_id are required' },
        { status: 400 }
      );
    }

    const supabase = createServiceRoleClient();

    // Verify caller has access to this project
    const hasAccess = await verifyProjectAccess(supabase, project_id, profile_id);
    if (!hasAccess) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    // Check if response already exists
    const { data: existing, error: fetchError } = await supabase
      .from('checklist_responses')
      .select('id, is_checked')
      .eq('project_id', project_id)
      .eq('item_id', item_id)
      .maybeSingle();

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    if (existing) {
      // Toggle
      const newChecked = !existing.is_checked;
      const { data, error } = await supabase
        .from('checklist_responses')
        .update({
          is_checked: newChecked,
          checked_at: newChecked ? new Date().toISOString() : null,
          checked_by: newChecked ? profile_id : null,
        })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json(data);
    } else {
      // Validate item_id belongs to the given stage_number
      const { data: itemCheck } = await supabase
        .from('stage_checklist_items')
        .select('stage_number')
        .eq('id', item_id)
        .single();

      if (!itemCheck || itemCheck.stage_number !== stage_number) {
        return NextResponse.json({ error: 'item_id does not belong to stage_number' }, { status: 400 });
      }

      // Create new
      const { data, error } = await supabase
        .from('checklist_responses')
        .insert({
          project_id,
          stage_number,
          item_id,
          is_checked: true,
          checked_at: new Date().toISOString(),
          checked_by: profile_id,
        })
        .select()
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      return NextResponse.json(data);
    }
  } catch (error) {
    console.error('Stage checklists POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
