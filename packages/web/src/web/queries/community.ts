import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { orpc } from "../lib/api";

// ---- Public reads (used across the site) ----
export function useGroups() {
  return useQuery(orpc.groups.list.queryOptions());
}
export function useTeam() {
  return useQuery(orpc.team.list.queryOptions());
}
export function useFounders() {
  return useQuery(orpc.founders.list.queryOptions());
}

// ---- Admin reads ----
export function useGroupsAdmin(enabled: boolean) {
  return useQuery({ ...orpc.groups.listAdmin.queryOptions(), enabled });
}

// ---- Mutations (admin) ----
export function useGroupMutations() {
  const qc = useQueryClient();
  const invalidate = () => {
    qc.invalidateQueries({ queryKey: orpc.groups.list.key() });
    qc.invalidateQueries({ queryKey: orpc.groups.listAdmin.key() });
  };
  return {
    create: useMutation(orpc.groups.create.mutationOptions({ onSuccess: invalidate })),
    update: useMutation(orpc.groups.update.mutationOptions({ onSuccess: invalidate })),
    remove: useMutation(orpc.groups.delete.mutationOptions({ onSuccess: invalidate })),
  };
}

export function useTeamMutations() {
  const qc = useQueryClient();
  const invalidate = () => qc.invalidateQueries({ queryKey: orpc.team.list.key() });
  return {
    create: useMutation(orpc.team.create.mutationOptions({ onSuccess: invalidate })),
    update: useMutation(orpc.team.update.mutationOptions({ onSuccess: invalidate })),
    remove: useMutation(orpc.team.delete.mutationOptions({ onSuccess: invalidate })),
  };
}

export function useFounderMutations() {
  const qc = useQueryClient();
  const invalidate = () => qc.invalidateQueries({ queryKey: orpc.founders.list.key() });
  return {
    create: useMutation(orpc.founders.create.mutationOptions({ onSuccess: invalidate })),
    update: useMutation(orpc.founders.update.mutationOptions({ onSuccess: invalidate })),
    remove: useMutation(orpc.founders.delete.mutationOptions({ onSuccess: invalidate })),
  };
}
