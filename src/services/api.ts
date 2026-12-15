import { supabase } from "@/lib/supabase";
import type { Project, Task, User } from "@/types";
import type { PostgrestError } from "@supabase/supabase-js";
import {
  toProject,
  toProjectPatch,
  toTask,
  toTaskInsert,
  toTaskPatch,
  toUser,
  type ProfileRow,
  type ProjectRow,
  type TaskRow,
} from "./mappers";

function check(error: PostgrestError | null): void {
  if (error) throw new Error(error.message);
}

export async function fetchAll(): Promise<{
  users: User[];
  projects: Project[];
  tasks: Task[];
}> {
  const [profiles, projects, tasks] = await Promise.all([
    supabase.from("profiles").select("*"),
    supabase
      .from("projects")
      .select("*, project_members(user_id)")
      .order("created_at"),
    supabase.from("tasks").select("*").order("created_at"),
  ]);

  check(profiles.error);
  check(projects.error);
  check(tasks.error);

  return {
    users: ((profiles.data ?? []) as ProfileRow[]).map(toUser),
    projects: ((projects.data ?? []) as ProjectRow[]).map(toProject),
    tasks: ((tasks.data ?? []) as TaskRow[]).map(toTask),
  };
}

export async function insertProject(
  p: Project,
  ownerId: string,
): Promise<void> {
  const { error } = await supabase.from("projects").insert({
    id: p.id,
    owner_id: ownerId,
    name: p.name,
    description: p.description,
    status: p.status,
    due_date: p.dueDate ?? null,
  });
  check(error);
}

export async function patchProject(
  id: string,
  patch: Partial<Project>,
): Promise<void> {
  const body = toProjectPatch(patch);
  if (Object.keys(body).length === 0) return;

  const { error } = await supabase.from("projects").update(body).eq("id", id);
  check(error);
}

export async function removeProject(id: string): Promise<void> {
  const { error } = await supabase.from("projects").delete().eq("id", id);
  check(error);
}

export async function insertTask(t: Task): Promise<void> {
  const { error } = await supabase.from("tasks").insert(toTaskInsert(t));
  check(error);
}

export async function patchTask(
  id: string,
  patch: Partial<Task>,
): Promise<void> {
  const body = toTaskPatch(patch);
  if (Object.keys(body).length === 0) return;
  const { error } = await supabase.from("tasks").update(body).eq("id", id);
  check(error);
}

export async function removeTask(id: string): Promise<void> {
  const { error } = await supabase.from("tasks").delete().eq("id", id);
  check(error);
}

export async function addMember(
  projectId: string,
  email: string,
): Promise<User> {
  const found = await supabase
    .from("profiles")
    .select("*")
    .eq("email", email.toLowerCase())
    .maybeSingle();

  check(found.error);
  if (!found.data)
    throw new Error("No user with this email. They need to sign up first");

  const profile = found.data as ProfileRow;
  const { error } = await supabase.from("project_members").insert({
    project_id: projectId,
    user_id: profile.id,
  });

  if (error?.code === "23505")
    throw new Error("Already a member of this project.");
  if (error?.code === "42501")
    throw new Error("Only the project owner can add members.");

  check(error);

  return toUser(profile);
}

export async function updateProfile(
  id: string,
  name: string,
  role: string,
): Promise<void> {
  const { error } = await supabase
    .from("profiles")
    .update({ name, role })
    .eq("id", id);
  check(error);
}
